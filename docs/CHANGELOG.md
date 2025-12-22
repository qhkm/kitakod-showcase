# SuperUtils Launch Changelog

## December 18, 2024 - Launch Prep Session

### Summary
Prepared SuperUtils for December 23 Product Hunt launch with new landing page, Stripe integration, and marketing content.

---

### Files Created

| File | Purpose |
|------|---------|
| `src/app/launch/page.tsx` | New launch/waitlist page with countdown timer, pricing preview, early bird offer |
| `src/lib/config.ts` | Central config for pricing tiers, app data, Stripe price IDs |
| `src/lib/stripe.ts` | Stripe SDK setup for Cloudflare Workers |
| `src/app/api/checkout/route.ts` | Stripe checkout session API |
| `docs/LAUNCH_CONTENT.md` | Reddit post, Twitter thread, LinkedIn post, DM templates |
| `docs/CHANGELOG.md` | This file |
| `CLAUDE.md` | Project documentation for Claude Code |

### Files Modified

| File | Changes |
|------|---------|
| `package.json` | Added `stripe` dependency |

---

### Launch Page Features (`/launch`)

- Countdown timer to Dec 23 launch
- Waitlist form with D1 database integration
- 30% early bird discount messaging (code: EARLYBIRD)
- Pricing cards for 4 license tiers
- All 9 apps displayed (3 live, 6 coming soon)
- Mobile responsive design

### Pricing Tiers Configured

| Tier | Licenses | Price | Early Bird (30% off) |
|------|----------|-------|----------------------|
| Starter | 3 | $49 | $34 |
| Team | 5 | $79 | $55 |
| Business | 7 | $99 | $69 |
| Enterprise | 10 | $129 | $90 |

### API Endpoints

| Endpoint | Method | Status |
|----------|--------|--------|
| `/api/waitlist` | POST | ✅ Existing |
| `/api/checkout` | POST | ✅ New |

---

### Marketing Content Created

**Reddit (r/macapps):**
- Title: "I built 9 Mac menu bar utilities - bundling them for launch next week"
- Includes Konbato 30k views social proof
- Links to waitlist

**Twitter Thread (7 tweets):**
- Journey narrative
- What's in SuperUtils
- Pricing philosophy
- Early bird CTA

**LinkedIn:**
- "Why I'm betting on native Mac apps in 2025"
- Professional angle on local-first, subscription fatigue

**DM Templates:**
- Indie hacker outreach
- Newsletter writer outreach

---

### Deployment

**Deployed to Cloudflare:** ✅ December 18, 2024

```
Deployed superutils-app (21.39 sec)
  - superutils.app (custom domain)
  - www.superutils.app (custom domain)
  - Version ID: 355f83ad-2fc2-483a-9fea-4d17a2c1b9e0
```

**Live URLs:**
- https://superutils.app/launch (waitlist page)
- https://superutils.app (main landing)

---

### TODO (Remaining)

- [x] Deploy to Cloudflare (`pnpm run deploy`) ✅
- [ ] Create Stripe products in dashboard
- [ ] Add Stripe price IDs to Cloudflare env vars
- [ ] Post Reddit content to r/macapps
- [ ] Post Twitter thread
- [ ] Set up Product Hunt Coming Soon page
- [ ] Record demo videos (WhisperIn, MotionDeck)

---

### 5-Day Launch Plan

| Day | Date | Theme | Key Actions |
|-----|------|-------|-------------|
| 1 | Dec 18 | Foundation | Deploy site, post Reddit + Twitter |
| 2 | Dec 19 | Demo | Record & post demo videos |
| 3 | Dec 20 | Story | "Why I built this" journey content |
| 4 | Dec 21 | Community | Engage, help others, build karma |
| 5 | Dec 22 | Prime | Final countdown, waitlist push |
| **LAUNCH** | Dec 23 | 🚀 | Product Hunt + Email + All channels |

---

### Environment Variables Needed

Add to Cloudflare dashboard or `wrangler.jsonc`:

```
STRIPE_SECRET_KEY=sk_live_xxx
STRIPE_PRICE_STARTER=price_xxx
STRIPE_PRICE_TEAM=price_xxx
STRIPE_PRICE_BUSINESS=price_xxx
STRIPE_PRICE_ENTERPRISE=price_xxx
```

---

### Commands Reference

```bash
# Development
pnpm dev

# Build & Deploy
pnpm run deploy

# Test locally with Cloudflare bindings
pnpm run dev:worker
```

---

### Notes

- Build tested and passing ✅
- Stripe API version: 2025-02-24.acacia
- Using OpenNext for Cloudflare Workers deployment
- Waitlist entries go to `download_leads` table in `licensehub-db` D1

---

*Last updated: December 18, 2024*
