import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { getStripe, getAppUrl } from '@/lib/stripe'
import { CONFIG } from '@/lib/config'

export async function POST(request: Request) {
  try {
    const { tierId, email } = await request.json()

    // Get affiliate tracking cookies (set by /api/affiliates/track proxy)
    const cookieStore = await cookies()
    const affiliateRef = cookieStore.get('affiliate_ref')?.value || ''
    const visitorId = cookieStore.get('visitor_id')?.value || ''

    // Find the pricing tier
    const tier = CONFIG.pricing.find(t => t.id === tierId)
    if (!tier) {
      return NextResponse.json(
        { error: 'Invalid pricing tier' },
        { status: 400 }
      )
    }

    // Get the Stripe price ID from environment
    const priceId = CONFIG.stripe.prices[tierId as keyof typeof CONFIG.stripe.prices]

    const stripe = getStripe()
    const appUrl = getAppUrl()

    // Get tier description
    const getTierDescription = (id: string) => {
      switch (id) {
        case 'early-bird':
          return 'Early Bird: All 10 SuperUtils apps, unlimited Macs, lifetime updates'
        case 'lifetime':
          return 'Lifetime: All 10 current SuperUtils apps, unlimited Macs'
        case 'unlimited':
          return 'Unlimited: All current + future SuperUtils apps, forever'
        default:
          return 'SuperUtils lifetime access'
      }
    }

    // If we have a Stripe price ID, use it
    // Otherwise, create a dynamic price (for testing)
    const lineItems = priceId
      ? [{ price: priceId, quantity: 1 }]
      : [{
          price_data: {
            currency: 'usd',
            product_data: {
              name: `SuperUtils ${tier.name}`,
              description: getTierDescription(tier.id),
              metadata: {
                tier_id: tier.id,
              },
            },
            unit_amount: tier.price,
          },
          quantity: 1,
        }]

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      line_items: lineItems,
      customer_email: email || undefined,
      success_url: `${appUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/prelaunch`,
      metadata: {
        tier_id: tier.id,
        source: 'superutils_launch',
        // Affiliate tracking
        affiliate_ref: affiliateRef,
        visitor_id: visitorId,
      },
      allow_promotion_codes: true,
    })

    return NextResponse.json({
      sessionId: session.id,
      url: session.url,
    })
  } catch (error) {
    console.error('Checkout error:', error)
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    )
  }
}
