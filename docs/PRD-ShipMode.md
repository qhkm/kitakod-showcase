# ShipMode - Product Requirements Document

## Overview

**Product Name:** ShipMode
**Tagline:** Enter focus. Ship faster.
**Category:** Productivity / Focus App
**Platform:** macOS (primary), Windows (future)
**Bundle:** Part of SuperUtils toolkit

---

## Problem Statement

### The Problem
Builders (developers, designers, creators) lose 2-4 hours daily to digital distractions. Social media, news sites, Slack notifications, and app-switching destroy deep work and delay shipping.

### Current Solutions & Gaps

| Competitor | Price | Gap |
|------------|-------|-----|
| Freedom | $8.99/mo | Expensive, subscription fatigue |
| Cold Turkey | $39 one-time | Too aggressive, can't disable |
| Focus (heyfocus.com) | $19 one-time | No shipping/builder focus |
| 1Focus | $9.99/yr | Limited features, basic UI |
| SelfControl | Free | Dated UI, no app blocking |

**Gap in market:** No focus app designed specifically for builders with shipping mindset, streak tracking, and affordable pricing.

---

## Target Users

### Primary Persona: "The Indie Builder"
- Solo developer, designer, or creator
- Ships products (apps, websites, content)
- Works from home, easily distracted
- Values: Speed, simplicity, ownership
- Pain: Can't focus for more than 30 mins

### Secondary Persona: "The Side Hustler"
- Has day job, builds on the side
- Limited time (evenings, weekends)
- Needs to maximize every hour
- Pain: Wastes precious building time on distractions

---

## Product Vision

**Vision:** The default focus app for builders who ship.

**Positioning:** ShipMode is the focus app that thinks like a builder. Not just blocking distractions, but building shipping habits.

---

## Core Features (MVP)

### 1. Quick Block Mode
**Priority:** P0 (Must Have)

- One-click activation from menu bar
- Blocks predefined list of distracting sites/apps
- Visual indicator showing "Ship Mode Active"
- Cannot be disabled until timer ends (with emergency override)

**User Story:**
> As a builder, I want to activate focus mode instantly so I can start deep work without friction.

### 2. Website Blocker
**Priority:** P0 (Must Have)

- Block distracting websites (Twitter/X, Reddit, YouTube, HackerNews, etc.)
- Custom blocklist support
- Allowlist for work-related sites
- Works across all browsers (Safari, Chrome, Firefox, Arc)
- System-level blocking (not just browser extension)

**Default Blocklist:**
```
twitter.com, x.com
reddit.com
youtube.com (optional)
facebook.com
instagram.com
tiktok.com
news.ycombinator.com
linkedin.com/feed
netflix.com
```

### 3. App Blocker
**Priority:** P0 (Must Have)

- Block distracting apps (Slack, Discord, Messages, Mail)
- Prevent app launch during focus sessions
- Gentle redirect: "You're in Ship Mode. Back to work!"

**Default App Blocklist:**
```
Slack
Discord
Messages
Mail
Twitter
Telegram
WhatsApp
```

### 4. Focus Timer
**Priority:** P0 (Must Have)

- Pomodoro-style timer (25/50/90 min presets)
- Custom duration support
- Visual countdown in menu bar
- Sound notification on completion
- Auto-disable blocking when timer ends

**Timer Presets:**
| Name | Duration | Break |
|------|----------|-------|
| Quick Sprint | 25 min | 5 min |
| Deep Work | 50 min | 10 min |
| Ship Session | 90 min | 15 min |
| Custom | User-defined | User-defined |

### 5. Ship Streaks
**Priority:** P1 (Should Have)

- Track consecutive days of focus sessions
- Daily goal: Complete X focus sessions
- Streak counter in menu bar
- Weekly/monthly summary
- Motivational messages

**Streak Milestones:**
- 3 days: "Getting started!"
- 7 days: "One week of shipping!"
- 30 days: "Ship machine!"
- 100 days: "Legendary shipper!"

### 6. Schedule Mode
**Priority:** P1 (Should Have)

- Auto-activate Ship Mode at set times
- Weekday/weekend schedules
- Example: Block distractions 9am-12pm, 2pm-5pm on weekdays

---

## User Interface

### Menu Bar App
- Minimal footprint, lives in menu bar
- Click to reveal dropdown:
  - Start Ship Mode (with timer selection)
  - Current streak display
  - Quick settings access
  - Today's stats

### Menu Bar States

| State | Icon | Color |
|-------|------|-------|
| Inactive | Ship outline | Gray |
| Active | Ship filled | Green |
| Streak active | Ship + flame | Orange |

### Block Screen
When user tries to access blocked site/app:
```
┌─────────────────────────────────────┐
│                                     │
│          🚀 Ship Mode Active        │
│                                     │
│    You're building something great. │
│    Stay focused.                    │
│                                     │
│         42:18 remaining             │
│                                     │
│    [Emergency Override - 30s wait]  │
│                                     │
└─────────────────────────────────────┘
```

### Settings Window
- Blocked websites (add/remove)
- Blocked apps (add/remove)
- Timer presets
- Schedule configuration
- Streak settings
- Keyboard shortcuts

---

## Technical Requirements

### Platform
- macOS 12.0+ (Monterey and later)
- Native Swift/SwiftUI
- Menu bar app architecture

### Permissions Required
- Accessibility (for app blocking)
- Screen Time API (optional, for enhanced blocking)
- Network (for website blocking via /etc/hosts or proxy)

### Blocking Methods

**Website Blocking Options:**
1. `/etc/hosts` modification (requires admin)
2. Local proxy server (no admin needed)
3. Browser extension companion (fallback)
4. Network Extension (most robust)

**Recommended:** Network Extension for reliability

**App Blocking:**
- Use Accessibility API to detect app launches
- Immediately hide/quit blocked apps
- Show redirect overlay

### Data Storage
- Local SQLite database (GRDB)
- Streak data, session history, settings
- No cloud sync (privacy-first)
- Export data as JSON

---

## Monetization

### Freemium Model

| Feature | Free | Pro ($9.99/yr) |
|---------|------|----------------|
| Website blocking | 5 sites | Unlimited |
| App blocking | 3 apps | Unlimited |
| Focus timer | ✅ | ✅ |
| Ship streaks | 7-day view | Unlimited history |
| Schedules | 1 schedule | Unlimited |
| Stats/analytics | Basic | Detailed |
| Emergency override | 60s wait | 10s wait |

### Pricing
- **Free:** Core blocking features with limits
- **Pro:** $9.99/year (matches SuperUtils pricing)
- **Bundle:** Included in SuperUtils Pro bundle

---

## Success Metrics

### Primary Metrics
| Metric | Target (6 months) |
|--------|-------------------|
| Downloads | 10,000 |
| DAU | 2,000 |
| Free → Pro conversion | 5% |
| 7-day retention | 40% |
| 30-day retention | 25% |

### Secondary Metrics
- Average session length
- Streak length distribution
- Most blocked sites/apps
- NPS score

---

## Development Phases

### Phase 1: MVP (4 weeks)
- [ ] Menu bar app shell
- [ ] Basic website blocking (/etc/hosts)
- [ ] Focus timer with presets
- [ ] Start/stop Ship Mode
- [ ] Basic settings UI

### Phase 2: Core Features (3 weeks)
- [ ] App blocking via Accessibility API
- [ ] Ship streaks tracking
- [ ] Block screen overlay
- [ ] Custom blocklists
- [ ] Keyboard shortcuts

### Phase 3: Polish (2 weeks)
- [ ] Schedule mode
- [ ] Stats dashboard
- [ ] Onboarding flow
- [ ] Pro upgrade flow
- [ ] Sparkle auto-updates

### Phase 4: Launch (1 week)
- [ ] Landing page (shipmode.app)
- [ ] App Store submission (optional)
- [ ] Integration with SuperUtils site
- [ ] Launch marketing

---

## Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| macOS permissions complex | High | Start with /etc/hosts, iterate |
| Users bypass blocking | Medium | Multiple blocking methods |
| Low conversion to Pro | Medium | Generous free tier, focus on value |
| Competitor copies features | Low | Ship fast, build community |

---

## Open Questions

1. Should we support iOS/iPadOS?
2. Cloud sync for streaks across devices?
3. Team/enterprise features?
4. Integration with other SuperUtils apps?

---

## Appendix

### Competitive Analysis Detail

**Freedom ($8.99/mo)**
- Pros: Cross-platform, reliable blocking
- Cons: Expensive subscription, complex UI

**Cold Turkey ($39)**
- Pros: Very strict blocking
- Cons: Too aggressive, intimidating

**Focus by heyfocus.com ($19)**
- Pros: Good macOS integration
- Cons: No shipping/builder focus, dated design

**1Focus ($9.99/yr)**
- Pros: Affordable, simple
- Cons: Limited features, basic

### Inspiration
- Forest app (gamification)
- Streaks app (habit tracking)
- Linear (builder-focused design)
- Raycast (menu bar UX)

---

*Document Version: 1.0*
*Last Updated: December 2024*
*Author: SuperUtils Team*
