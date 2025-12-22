# SuperUtils Affiliate System - Quick Start

## What You Already Have ✅

**LicenseHub API** (`license-hub/api/`) has a complete affiliate system:
- Affiliate signup, approval, management
- Referral tracking via cookies (30-day attribution)
- Custom discount codes
- Commission calculation & Stripe Connect payouts
- Full admin dashboard

**SuperUtils.app** (`kitakod-showcase/`) has:
- Working Stripe checkout
- Pricing tiers configured

## What's Missing ❌

1. **Referral tracking** on SuperUtils landing page
2. **Cookie passing** to Stripe checkout
3. **Webhook handler** to create conversions
4. **Admin UI** connection (optional - already exists in license-hub)

---

## 3-Step Integration

### Step 1: Track Referrals (5 min)

**Option A: Client-side** (simpler)

Add to `src/app/layout.tsx`:

```tsx
useEffect(() => {
  const ref = new URLSearchParams(window.location.search).get('ref');
  if (ref) {
    fetch(`https://licensehub-api.qhkmdev90.workers.dev/api/affiliates/track?ref=${ref}&redirect=${window.location.href}`, {
      credentials: 'include'
    });
  }
}, []);
```

**Option B: Server-side** (better SEO)

Create `src/middleware.ts`:

```ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const ref = request.nextUrl.searchParams.get('ref');
  if (ref) {
    const trackUrl = `https://licensehub-api.qhkmdev90.workers.dev/api/affiliates/track?ref=${ref}&redirect=${request.url}`;
    return NextResponse.redirect(trackUrl);
  }
  return NextResponse.next();
}
```

### Step 2: Update Checkout (2 min)

Edit `src/app/api/checkout/route.ts`:

```diff
+ import { cookies } from 'next/headers';

  export async function POST(request: Request) {
+   const cookieStore = cookies();
+   const affiliateRef = cookieStore.get('affiliate_ref')?.value;
+   const visitorId = cookieStore.get('visitor_id')?.value;

    const session = await stripe.checkout.sessions.create({
      // ... existing code ...
      metadata: {
        tier_id: tier.id,
        licenses: tier.licenses.toString(),
+       affiliate_ref: affiliateRef || '',
+       visitor_id: visitorId || '',
      },
    });
  }
```

### Step 3: Stripe Webhook (10 min)

Create `src/app/api/stripe/webhook/route.ts`:

```ts
import { NextRequest, NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe';

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get('stripe-signature')!;
  const stripe = getStripe();

  const event = stripe.webhooks.constructEvent(
    body,
    signature,
    process.env.STRIPE_WEBHOOK_SECRET!
  );

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const { affiliate_ref, visitor_id, licenses } = session.metadata;

    if (affiliate_ref && visitor_id) {
      // Call LicenseHub to create conversion
      await fetch('https://licensehub-api.qhkmdev90.workers.dev/api/stripe/webhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'affiliate.conversion',
          data: {
            affiliateRef: affiliate_ref,
            visitorId: visitor_id,
            stripeSessionId: session.id,
            amountCents: session.amount_total,
            productSlug: 'superutils',
            licenseType: 'lifetime',
            licenseCount: parseInt(licenses || '1'),
            customerEmail: session.customer_email,
          }
        })
      });
    }
  }

  return NextResponse.json({ received: true });
}
```

**Add env vars** to `wrangler.jsonc`:

```jsonc
{
  "vars": {
    "STRIPE_WEBHOOK_SECRET": "whsec_xxx"
  }
}
```

**Configure in Stripe Dashboard**:
- Webhook URL: `https://superutils.app/api/stripe/webhook`
- Event: `checkout.session.completed`

---

## Testing

```bash
# 1. Create test affiliate
curl -X POST https://licensehub-api.qhkmdev90.workers.dev/api/affiliates/apply \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test1234","name":"Test Affiliate"}'

# 2. Admin approve (in license-hub/admin dashboard)

# 3. Get referral code from dashboard (e.g., REF-TEST1234)

# 4. Test link
open "https://superutils.app?ref=REF-TEST1234"

# 5. Complete checkout

# 6. Verify conversion created
wrangler d1 execute licensehub-db --remote \
  --command "SELECT * FROM affiliate_conversions ORDER BY created_at DESC LIMIT 1"
```

---

## Commission Setup

**Default**: 30% commission on all sales

**Admin can override** per affiliate:
- `commission_type`: "percentage" or "fixed"
- `commission_value`: 30 (for 30%) or 1000 (for $10 fixed)
- `max_discount_percent`: 25 (max discount affiliates can offer)

**Example**:
- User buys Team tier ($79)
- Affiliate commission: $23.70 (30% of $79)
- Payout via Stripe Connect (automated)

---

## Admin Dashboard

Already exists at: **https://licensehub-admin.pages.dev/affiliate**

Features:
- ✅ Approve/reject applications
- ✅ Set commission rates
- ✅ View conversions
- ✅ Create payouts
- ✅ Process via Stripe Connect

---

## Marketing Examples

**Referral Links**:
```
https://superutils.app?ref=JOHNDOE
https://superutils.app?ref=productivitypro&utm_source=youtube
```

**Affiliate Creates Discount Code**:
- Code: `PRODUCTIVITY20`
- Discount: 20% off
- Commission: 30% of discounted price
- Max uses: 100

**User Journey**:
1. Clicks `superutils.app?ref=JOHNDOE`
2. Cookie saved (30 days)
3. Buys with code `PRODUCTIVITY20`
4. Pays: $63.20 (Team tier $79 - 20%)
5. Affiliate earns: $18.96 (30% of $63.20)

---

## Next Steps

1. **Deploy integration** (Steps 1-3 above)
2. **Test end-to-end** with real Stripe test mode
3. **Recruit affiliates** (optional /affiliate landing page)
4. **Monitor dashboard** for conversions
5. **Monthly payouts** via admin panel

---

**Full docs**: See `AFFILIATE_INTEGRATION.md` for complete implementation details.
