/**
 * SuperUtils Configuration
 * Single source of truth for app data and pricing
 */

export const CONFIG = {
  name: 'SuperUtils',
  tagline: 'Essential Mac Utilities',
  description: '9 Mac utilities. One price. Lifetime access.',
  domain: 'superutils.app',
  supportEmail: 'support@kitakodventures.com',

  // Launch date
  launchDate: '2025-12-23T00:01:00-08:00', // Dec 23, 12:01 AM PT

  // Social
  twitter: '@qhkmdev9',
  productHunt: 'superutils',

  // Stripe Configuration
  stripe: {
    // Price IDs from Stripe Dashboard
    prices: {
      earlyBird: process.env.STRIPE_PRICE_EARLY_BIRD || 'price_1Sh3tGHnwwc3ALUd1d8KGtGK',   // $99
      lifetime: process.env.STRIPE_PRICE_LIFETIME || 'price_1Sh3tOHnwwc3ALUdzckVaNqz',       // $149
    },
  },

  // Pricing Tiers
  pricing: [
    {
      id: 'early-bird',
      name: 'Early Bird',
      price: 9900, // cents ($99)
      priceDisplay: '$99',
      originalPrice: 14900, // cents ($149)
      originalPriceDisplay: '$149',
      popular: true,
      badge: 'EARLY BIRD',
      subtitle: 'Until Product Hunt launch',
      features: [
        'All 9 apps included',
        'Lifetime updates',
        'Works 100% offline',
        'No tracking or telemetry',
        'Test free first',
      ],
    },
    {
      id: 'lifetime',
      name: 'Lifetime',
      price: 14900, // cents ($149)
      priceDisplay: '$149',
      originalPrice: 43000, // cents ($430 retail value)
      originalPriceDisplay: '$430',
      popular: false,
      badge: 'LAUNCH PRICE',
      subtitle: 'After PH launch, until Dec 31',
      features: [
        'All 9 apps included',
        'Lifetime updates',
        'Works 100% offline',
        'No tracking or telemetry',
        'Test free first',
      ],
    },
  ],

  // Early bird deadline (PH launch)
  earlyBirdDeadline: '2025-12-23T00:00:00-08:00',

  // Lifetime deadline (subscription starts Jan 1)
  lifetimeDeadline: '2025-01-01T00:00:00-08:00',

  // Apps in the bundle (9 total)
  apps: {
    live: [
      { id: 'whisperin', name: 'WhisperIn', tagline: 'Talk 3x faster than typing', url: 'https://whisperin.app' },
      { id: 'motiondeck', name: 'MotionDeck', tagline: 'Ship demos in minutes', url: 'https://motiondeck.app' },
      { id: 'clipboardpro', name: 'ClipBoard Pro', tagline: 'Never lose a copy again', url: 'https://clipboardpro.superutils.app' },
      { id: 'shipmode', name: 'ShipMode', tagline: 'Stay focused. Get more done.', url: 'https://shipmode.app' },
      { id: 'cursor', name: 'MagicCursor', tagline: 'AI writing in any app', url: 'https://magiccursor.app' },
      { id: 'demonchat', name: 'DemonChat', tagline: 'All your AI chats in one app', url: '#' },
      { id: 'thundersearch', name: 'ThunderSearch', tagline: 'Organize your screenshots.', url: '#' },
      { id: 'quickshot', name: 'QuickShot', tagline: 'Capture. Annotate. Share.', url: '#' },
      { id: 'rocketprompt', name: 'RocketPrompt', tagline: 'Your prompts, ready to launch.', url: '#' },
    ],
    comingSoon: [],
  },
} as const

export type PricingTier = typeof CONFIG.pricing[number]
export type AppInfo = typeof CONFIG.apps.live[number]
