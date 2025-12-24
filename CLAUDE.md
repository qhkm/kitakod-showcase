# SuperUtils.app - CLAUDE.md

Landing page and marketing site for the SuperUtils app bundle.

## Project Overview

SuperUtils is a bundle of macOS productivity apps for builders. One toolkit, multiple apps.

**Domain:** superutils.app
**Stack:** Next.js 15 + Tailwind + OpenNext on Cloudflare Workers
**Database:** LicenseHub D1 (shared with all Kitakod apps)
**Launch Date:** December 23, 2024

## Products (10 Total)

### Live (5)

| App | Tagline | URL | Status |
|-----|---------|-----|--------|
| WhisperIn | Talk 3x faster than typing | whisperin.app | Production |
| MotionDeck | Ship demos in minutes | motiondeck.app | Production |
| Konbato | Drag. Drop. Done. | konbato.app | Production |
| ClipBoard Pro | Never lose a copy again | clipboardpro.superutils.app | Production |
| ShipMode | Enter focus. Ship faster. | shipmode.app | Production |

### Coming Soon (5)

| App | Tagline | Description |
|-----|---------|-------------|
| MagicCursor | AI writing in any app | Universal AI text enhancement |
| NoteAI | Think out loud, stay organized | Voice-first note taking with AI |
| ThunderSearch | Find it. Fast. | Visual search within screenshots and videos |
| MarkShot | Capture. Annotate. Share. | Screenshot annotation tool |
| RocketPrompt | Your prompts, ready to launch. | AI prompt library manager |

## Commands

```bash
# Development
pnpm dev              # Start dev server (Turbopack)
pnpm run dev:worker   # Dev with Cloudflare bindings

# Build & Deploy
pnpm run deploy       # Build + deploy to Cloudflare

# Preview
pnpm run preview:worker  # Preview production build locally
```

## Project Structure

```
kitakod-showcase/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Main landing page
│   │   ├── launch/page.tsx   # Launch waitlist page (NEW)
│   │   ├── layout.tsx        # Root layout
│   │   ├── globals.css       # Tailwind styles
│   │   └── api/
│   │       ├── waitlist/     # Waitlist signup endpoint
│   │       └── checkout/     # Stripe checkout (NEW)
│   └── lib/
│       ├── config.ts         # App & pricing config (NEW)
│       └── stripe.ts         # Stripe SDK setup (NEW)
├── docs/
│   ├── CHANGELOG.md          # Session logs (NEW)
│   └── LAUNCH_CONTENT.md     # Marketing content (NEW)
├── wrangler.jsonc            # Cloudflare config
├── open-next.config.ts       # OpenNext config
└── package.json
```

## API Endpoints

| Endpoint | Method | Description | Status |
|----------|--------|-------------|--------|
| `/api/waitlist` | POST | Add email to waitlist (D1) | ✅ Live |
| `/api/checkout` | POST | Create Stripe checkout session | ✅ Built |

## Pages

| Route | Description | Status |
|-------|-------------|--------|
| `/` | Main landing page | ✅ Live |
| `/launch` | Launch waitlist with pricing preview | ✅ Built |

## Database (LicenseHub D1)

Uses shared `licensehub-db` database. Waitlist entries stored in `download_leads` table:

```sql
-- Query waitlist signups
SELECT * FROM download_leads WHERE source = 'superutils' ORDER BY created_at DESC;

-- Count waitlist
SELECT COUNT(*) FROM download_leads WHERE source = 'superutils';
```

## Pricing Configuration

Defined in `src/lib/config.ts`:

| Tier | Licenses | Price | Early Bird (30% off) |
|------|----------|-------|----------------------|
| Starter | 3 | $49 | $34 |
| Team | 5 | $79 | $55 |
| Business | 7 | $99 | $69 |
| Enterprise | 10 | $129 | $90 |

**Early Bird Code:** `EARLYBIRD` (valid until Dec 24, 2024)

## Current State

- [x] Landing page live at superutils.app
- [x] Waitlist form working (D1)
- [x] 5 live app links
- [x] 5 coming soon apps displayed
- [x] `/launch` page with countdown timer
- [x] Stripe checkout API built
- [x] Pricing tiers configured
- [x] Marketing content drafted
- [x] Deployed to Cloudflare (Dec 18, 2024)
- [ ] Create Stripe products in dashboard
- [ ] Add Stripe env vars to Cloudflare

## Marketing & Launch

### Traction
- Konbato Reddit launch: **30k views**
- Building in public on Threads + Facebook

### Launch Plan (Dec 23, 2024)

| Day | Date | Theme | Key Action |
|-----|------|-------|------------|
| 1 | Dec 18 | Foundation | Deploy site, Reddit + Twitter posts |
| 2 | Dec 19 | Demo | Record demo videos |
| 3 | Dec 20 | Story | "Why I built this" journey |
| 4 | Dec 21 | Community | Engage, build karma |
| 5 | Dec 22 | Prime | Final countdown push |
| **LAUNCH** | Dec 23 | 🚀 | Product Hunt + Email blast |

### Content Ready (in `docs/LAUNCH_CONTENT.md`)
- [x] Reddit post for r/macapps
- [x] Twitter thread (7 tweets)
- [x] LinkedIn post
- [x] Threads cross-post
- [x] DM templates for outreach

### Target Subreddits

| Subreddit | Members | When to Post |
|-----------|---------|--------------|
| r/macapps | 180k | Day 1 |
| r/SideProject | 200k | Day 3 |
| r/indiehackers | 50k | Day 5 |
| r/productivity | 1.5M | Launch day |

## Environment Variables

Set in Cloudflare dashboard:

| Variable | Description | Status |
|----------|-------------|--------|
| `DB` | D1 database binding | ✅ Set |
| `STRIPE_SECRET_KEY` | Stripe API key | ❌ TODO |
| `STRIPE_PRICE_STARTER` | Price ID for 3 licenses | ❌ TODO |
| `STRIPE_PRICE_TEAM` | Price ID for 5 licenses | ❌ TODO |
| `STRIPE_PRICE_BUSINESS` | Price ID for 7 licenses | ❌ TODO |
| `STRIPE_PRICE_ENTERPRISE` | Price ID for 10 licenses | ❌ TODO |

## Deployment

```bash
# Full deploy to Cloudflare
pnpm run deploy

# This runs:
# 1. opennextjs-cloudflare build
# 2. wrangler deploy
```

**Custom domains:**
- superutils.app
- www.superutils.app

## Related Projects

| Project | Path | Description |
|---------|------|-------------|
| license-hub | `../license-hub/` | Centralized license management |
| whisper-in | `../whisper-in/` | Voice-to-text app |
| motiondeck | `../motiondeck/` | Screen recording app |
| goconvert | `../goconvert/` | File converter (Konbato) |
| ClipBoardPro | `../ClipBoardPro/` | Clipboard manager |

## Session Logs

See `docs/CHANGELOG.md` for detailed session logs of what was built and when.

---

*Last updated: December 18, 2024*
