# Affiliate System Integration for SuperUtils.app

## Overview

Integrate the existing LicenseHub affiliate system with SuperUtils.app to enable partner marketing and sales tracking.

**Current State**:
- ✅ LicenseHub has full affiliate infrastructure (tracking, codes, payouts)
- ✅ SuperUtils.app has Stripe checkout working
- ❌ No connection between checkout and affiliate tracking

**Goal**: Track affiliate referrals → attribute sales → calculate commissions → automate payouts

---

## Architecture

```
User Journey:
1. Click affiliate link → superutils.app?ref=ABC123
2. Cookie saved (30 days) via LicenseHub API
3. User purchases → Stripe checkout
4. Stripe webhook → LicenseHub creates conversion
5. Admin approves → Stripe Connect payout to affiliate
```

**Key Components**:
| Component | Location | Purpose |
|-----------|----------|---------|
| Affiliate API | `license-hub/api/src/routes/affiliates.ts` | Tracking, codes, payouts (existing) |
| SuperUtils Landing | `kitakod-showcase/` | Capture refs, send to checkout |
| Stripe Webhook | `kitakod-showcase/src/app/api/stripe/webhook/` | Create conversions |
| Admin Dashboard | `license-hub/admin/` | Manage affiliates (existing) |

---

## Implementation Steps

### Phase 1: Referral Tracking (Frontend)

**Add affiliate tracking script to SuperUtils landing page**

**File**: `kitakod-showcase/src/app/layout.tsx`

```typescript
// In <head> or useEffect
useEffect(() => {
  const urlParams = new URLSearchParams(window.location.search);
  const ref = urlParams.get('ref') || urlParams.get('affiliate');

  if (ref) {
    // Track referral via LicenseHub API
    fetch(`https://licensehub-api.qhkmdev90.workers.dev/api/affiliates/track?ref=${ref}&redirect=https://superutils.app`, {
      credentials: 'include' // Important for cookie
    });
  }
}, []);
```

**OR use server-side redirect** (better SEO):

**File**: `kitakod-showcase/src/middleware.ts` (create new)

```typescript
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const ref = request.nextUrl.searchParams.get('ref') ||
              request.nextUrl.searchParams.get('affiliate');

  if (ref) {
    // Redirect to LicenseHub tracking endpoint
    const trackUrl = new URL('https://licensehub-api.qhkmdev90.workers.dev/api/affiliates/track');
    trackUrl.searchParams.set('ref', ref);
    trackUrl.searchParams.set('redirect', request.nextUrl.toString());

    return NextResponse.redirect(trackUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/:path*',
};
```

**CORS Update**: Ensure LicenseHub API allows superutils.app origin (already done in index.ts)

---

### Phase 2: Checkout Integration

**Attach affiliate cookie to Stripe metadata**

**File**: `kitakod-showcase/src/app/api/checkout/route.ts`

```typescript
import { cookies } from 'next/headers';

export async function POST(request: Request) {
  // ... existing code ...

  // Get affiliate ref from cookie
  const cookieStore = cookies();
  const affiliateRef = cookieStore.get('affiliate_ref')?.value;
  const visitorId = cookieStore.get('visitor_id')?.value;

  // Create Stripe checkout session
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    // ... existing config ...
    metadata: {
      tier_id: tier.id,
      licenses: tier.licenses.toString(),
      promo_code: discountApplied ? promoCode : '',
      source: 'superutils_launch',

      // Add affiliate tracking
      affiliate_ref: affiliateRef || '',
      visitor_id: visitorId || '',
    },
  });

  return NextResponse.json({ sessionId: session.id, url: session.url });
}
```

---

### Phase 3: Stripe Webhook Handler

**Create webhook to record conversions**

**File**: `kitakod-showcase/src/app/api/stripe/webhook/route.ts` (create new)

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe';
import Stripe from 'stripe';

const WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get('stripe-signature')!;

    const stripe = getStripe();
    const event = stripe.webhooks.constructEvent(body, signature, WEBHOOK_SECRET);

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as Stripe.Checkout.Session;

      const affiliateRef = session.metadata?.affiliate_ref;
      const visitorId = session.metadata?.visitor_id;
      const tierLicenses = session.metadata?.licenses;

      // If there's an affiliate, create conversion in LicenseHub
      if (affiliateRef && visitorId) {
        const licenseHubApi = 'https://licensehub-api.qhkmdev90.workers.dev';

        // Call LicenseHub API to create conversion
        await fetch(`${licenseHubApi}/api/stripe/webhook`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Service-Key': process.env.LICENSEHUB_SERVICE_KEY!,
          },
          body: JSON.stringify({
            type: 'affiliate.conversion',
            data: {
              affiliateRef,
              visitorId,
              stripeSessionId: session.id,
              stripePaymentIntentId: session.payment_intent,
              amountCents: session.amount_total,
              productSlug: 'superutils',
              licenseType: 'lifetime',
              licenseCount: parseInt(tierLicenses || '1'),
              customerEmail: session.customer_email || session.customer_details?.email,
            }
          })
        });
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json({ error: 'Webhook failed' }, { status: 400 });
  }
}
```

**Environment Variable**: Add to Cloudflare Workers

```bash
# Set in Cloudflare dashboard or wrangler.toml
STRIPE_WEBHOOK_SECRET=whsec_xxx
LICENSEHUB_SERVICE_KEY=your_service_key
```

**Update LicenseHub Stripe webhook** to handle affiliate conversions:

**File**: `license-hub/api/src/routes/stripe.ts`

Add handler for `affiliate.conversion` type:

```typescript
// In handleWebhook function, add new case
case 'affiliate.conversion': {
  const { affiliateRef, visitorId, stripeSessionId, amountCents, customerEmail } = data;

  // Find affiliate by ref
  const affiliate = await env.DB.prepare(`
    SELECT id, commission_type, commission_value FROM affiliates
    WHERE (referral_code = ? OR custom_referral_slug = ?) AND status = 'approved'
  `).bind(affiliateRef.toUpperCase(), affiliateRef.toLowerCase()).first();

  if (!affiliate) break;

  // Calculate commission
  let commissionCents: number;
  if (affiliate.commission_type === 'percentage') {
    commissionCents = Math.floor(amountCents * (affiliate.commission_value / 100));
  } else {
    commissionCents = affiliate.commission_value;
  }

  // Create conversion record
  const now = Math.floor(Date.now() / 1000);
  await env.DB.prepare(`
    INSERT INTO affiliate_conversions (
      id, affiliate_id, visitor_id, stripe_session_id, stripe_payment_intent_id,
      order_amount_cents, commission_amount_cents, customer_email, product_slug,
      license_type, status, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'lifetime', 'pending', ?)
  `).bind(
    generateId(),
    affiliate.id,
    visitorId,
    stripeSessionId,
    data.stripePaymentIntentId,
    amountCents,
    commissionCents,
    customerEmail,
    'superutils',
    now
  ).run();

  break;
}
```

---

### Phase 4: Affiliate Dashboard (Optional)

**Create affiliate portal for partners**

**File**: `license-hub/admin/src/pages/AffiliateDashboard.tsx` (already exists)

Partners can:
- View their referral link: `https://superutils.app?ref=REFCODE`
- See clicks, conversions, earnings
- Create custom discount codes
- View payout history
- Connect Stripe account for automated payouts

**Public signup page**:

**File**: `kitakod-showcase/src/app/affiliate/page.tsx` (create new)

```tsx
export default function AffiliatePage() {
  return (
    <div className="container py-20">
      <h1>Become a SuperUtils Affiliate</h1>
      <p>Earn 30% commission on every sale you refer</p>

      <ul>
        <li>30% recurring commission on all sales</li>
        <li>90-day cookie duration</li>
        <li>Dashboard with real-time analytics</li>
        <li>Automated monthly payouts via Stripe</li>
      </ul>

      <a href="https://licensehub-admin.pages.dev/affiliate/apply">
        Apply Now
      </a>
    </div>
  );
}
```

---

### Phase 5: Admin Management

**Approve affiliates and process payouts**

**Existing**: `license-hub/admin/` already has full affiliate management:

| Feature | Endpoint | Status |
|---------|----------|--------|
| List pending affiliates | `/api/admin/affiliates/pending` | ✅ Built |
| Approve affiliate | `/api/admin/affiliates/:id/approve` | ✅ Built |
| List conversions | `/api/admin/affiliates/conversions` | ✅ Built |
| Create payout | `/api/admin/affiliates/payouts/create` | ✅ Built |
| Process via Stripe Connect | `/api/admin/affiliates/payouts/:id/process` | ✅ Built |

**Workflow**:
1. Affiliate applies via form
2. Admin reviews in dashboard → Approve with commission rate
3. Sales happen → Conversions auto-created
4. Admin approves conversions → Status: pending → approved
5. Monthly: Admin creates payout → Stripe Connect transfer

---

## Commission Structure

| Tier | Price | Affiliate Discount | Affiliate Commission (30%) |
|------|-------|-------------------|---------------------------|
| Starter (3) | $49 | 20% ($39) | $11.70 |
| Team (5) | $79 | 20% ($63) | $18.90 |
| Business (7) | $99 | 20% ($79) | $23.70 |
| Enterprise (10) | $129 | 20% ($103) | $30.90 |

**Early Bird**: Affiliates get commission on discounted price, not full price.

**Example**:
- User buys Team tier ($79) via affiliate link with EARLYBIRD code
- Final price: $55 (30% off)
- Affiliate earns: $16.50 (30% of $55)

---

## Deployment Checklist

### SuperUtils.app (kitakod-showcase)

- [ ] Add referral tracking middleware
- [ ] Update checkout to include affiliate cookies
- [ ] Create Stripe webhook handler
- [ ] Add STRIPE_WEBHOOK_SECRET to Cloudflare
- [ ] Add LICENSEHUB_SERVICE_KEY to Cloudflare
- [ ] Configure Stripe webhook URL: `https://superutils.app/api/stripe/webhook`
- [ ] (Optional) Create /affiliate landing page

### LicenseHub API

- [ ] Add affiliate.conversion handler to Stripe webhook
- [ ] Verify CORS allows superutils.app
- [ ] Create service key for webhook authentication

### Testing

```bash
# 1. Test referral tracking
curl "https://licensehub-api.qhkmdev90.workers.dev/api/affiliates/track?ref=TEST123&redirect=https://superutils.app"
# Should set cookies and redirect

# 2. Test checkout with cookie
# Open browser with cookie set, go through checkout

# 3. Test webhook locally
wrangler tail  # Watch logs
# Trigger test purchase via Stripe dashboard

# 4. Verify conversion created
wrangler d1 execute licensehub-db --remote --command \
  "SELECT * FROM affiliate_conversions ORDER BY created_at DESC LIMIT 5"
```

---

## Security Considerations

| Risk | Mitigation |
|------|------------|
| Cookie stuffing | Track IP hash, browser fingerprint |
| Fake conversions | Stripe webhook signature verification |
| Double attribution | Last-touch attribution (latest affiliate wins) |
| Promo code sharing | Limit uses per code, track patterns |

---

## Marketing Use Cases

### Example Affiliate Links

```
https://superutils.app?ref=JOHNSMITH
https://superutils.app?ref=techreview&utm_source=youtube
https://superutils.app?affiliate=productivityblog
```

### Discount Codes

Affiliates can create custom codes like:
- `PRODUCTIVITYPRO20` (20% off)
- `JOHN15` (15% off)
- `TECHREVIEW25` (25% off for first 100 uses)

---

## Future Enhancements

- [ ] Two-tier affiliate program (sub-affiliates)
- [ ] Lifetime value tracking (repeat customers)
- [ ] A/B test different commission rates
- [ ] Affiliate leaderboard
- [ ] Auto-approve affiliates with >10 conversions
- [ ] Email notifications for conversions/payouts
- [ ] Zapier integration for auto-recruitment

---

## Reference

**Existing Implementation**: license-hub/api/src/routes/affiliates.ts (2180 lines)

**Key Features Already Built**:
- ✅ Affiliate application & approval
- ✅ Referral link tracking with cookies
- ✅ Custom discount codes
- ✅ Commission calculation
- ✅ Payout creation & processing
- ✅ Stripe Connect integration
- ✅ Audit logging
- ✅ Admin dashboard

**What's Missing**: Integration with SuperUtils checkout (this plan addresses it)

---

*Last updated: Dec 20, 2024*
