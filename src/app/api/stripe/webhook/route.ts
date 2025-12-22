import { NextRequest, NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe';
import type Stripe from 'stripe';

const LICENSEHUB_API = 'https://licensehub-api.qhkmdev90.workers.dev';

/**
 * POST /api/stripe/webhook
 *
 * Handles Stripe webhook events:
 * - checkout.session.completed: Creates license and affiliate conversion
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get('stripe-signature');

    if (!signature) {
      console.error('Missing stripe-signature header');
      return NextResponse.json({ error: 'Missing signature' }, { status: 400 });
    }

    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    if (!webhookSecret) {
      console.error('STRIPE_WEBHOOK_SECRET not configured');
      return NextResponse.json({ error: 'Webhook not configured' }, { status: 500 });
    }

    const stripe = getStripe();
    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err) {
      console.error('Webhook signature verification failed:', err);
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
    }

    // Handle the event
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        await handleCheckoutCompleted(session);
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 500 }
    );
  }
}

/**
 * Handle successful checkout - create license and track affiliate conversion
 */
async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
  const metadata = session.metadata || {};
  const {
    tier_id,
    licenses,
    affiliate_ref,
    visitor_id,
    promo_code,
    source,
  } = metadata;

  console.log('Checkout completed:', {
    sessionId: session.id,
    tierId: tier_id,
    licenses,
    affiliateRef: affiliate_ref,
    email: session.customer_email || session.customer_details?.email,
  });

  // 1. Create license in LicenseHub (main purchase flow)
  try {
    const licenseResponse = await fetch(`${LICENSEHUB_API}/api/stripe/webhook`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        type: 'checkout.session.completed',
        data: {
          object: {
            id: session.id,
            payment_intent: session.payment_intent,
            amount_total: session.amount_total,
            customer_email: session.customer_email || session.customer_details?.email,
            metadata: {
              product: 'superutils',
              licenses: licenses || '1',
              tier_id: tier_id,
              source: source || 'superutils_launch',
            },
          },
        },
      }),
    });

    if (!licenseResponse.ok) {
      console.error('Failed to create license:', await licenseResponse.text());
    }
  } catch (error) {
    console.error('Error creating license:', error);
  }

  // 2. If affiliate ref exists, create conversion record
  if (affiliate_ref && visitor_id) {
    try {
      const conversionResponse = await fetch(`${LICENSEHUB_API}/api/affiliates/conversions/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Service-Key': process.env.LICENSEHUB_SERVICE_KEY || '',
        },
        body: JSON.stringify({
          affiliateRef: affiliate_ref,
          visitorId: visitor_id,
          stripeSessionId: session.id,
          stripePaymentIntentId: session.payment_intent,
          amountCents: session.amount_total || 0,
          productSlug: 'superutils',
          licenseType: 'lifetime',
          licenseCount: parseInt(licenses || '1', 10),
          customerEmail: session.customer_email || session.customer_details?.email,
          promoCode: promo_code || null,
        }),
      });

      if (!conversionResponse.ok) {
        console.error('Failed to create affiliate conversion:', await conversionResponse.text());
      } else {
        console.log('Affiliate conversion created for:', affiliate_ref);
      }
    } catch (error) {
      console.error('Error creating affiliate conversion:', error);
    }
  }
}
