/**
 * SuperUtils Configuration
 * Single source of truth for app data and pricing
 */

export const CONFIG = {
  name: 'SuperUtils',
  tagline: 'The Builder\'s Toolkit',
  description: '10 Mac utilities. One price. Lifetime access.',
  domain: 'superutils.app',
  supportEmail: 'support@kitakodventures.com',

  // Launch date
  launchDate: '2025-12-23T00:01:00-08:00', // Dec 23, 12:01 AM PT

  // Social
  twitter: '@qhkmdev9',
  productHunt: 'superutils',

  // Stripe Configuration
  stripe: {
    // Price IDs - set these after creating products in Stripe Dashboard
    prices: {
      earlyBird: process.env.STRIPE_PRICE_EARLY_BIRD || '',   // $49
      lifetime: process.env.STRIPE_PRICE_LIFETIME || '',       // $99
      unlimited: process.env.STRIPE_PRICE_UNLIMITED || '',     // $199
    },
  },

  // Pricing Tiers - Simple, no license counting
  pricing: [
    {
      id: 'early-bird',
      name: 'Early Bird',
      price: 4900, // cents
      priceDisplay: '$49',
      originalPrice: 9900, // cents
      originalPriceDisplay: '$99',
      popular: true,
      badge: 'BEST VALUE',
      subtitle: 'Limited time offer',
      features: [
        'All 10 apps included',
        '1 license key per app',
        'Lifetime updates',
        'Priority support',
      ],
    },
    {
      id: 'lifetime',
      name: 'Lifetime',
      price: 9900, // cents
      priceDisplay: '$99',
      originalPrice: null,
      originalPriceDisplay: null,
      popular: false,
      badge: null,
      subtitle: 'Current 10 apps only',
      features: [
        'All 10 apps included',
        '1 license key per app',
        'Lifetime updates',
        'Email support',
        'No future apps',
      ],
    },
    {
      id: 'unlimited',
      name: 'Unlimited',
      price: 19900, // cents
      priceDisplay: '$199',
      originalPrice: null,
      originalPriceDisplay: null,
      popular: false,
      badge: 'FOREVER',
      subtitle: 'Current + all future apps',
      features: [
        'All 10 current apps',
        'All future apps included',
        '1 license key per app',
        'Lifetime updates',
        'VIP support',
        'Never pay again',
      ],
    },
  ],

  // Early bird deadline
  earlyBirdDeadline: '2025-01-01T00:00:00-08:00', // Ends New Year

  // Apps in the bundle (10 total)
  apps: {
    live: [
      { id: 'whisperin', name: 'WhisperIn', tagline: 'Talk 3x faster than typing', url: 'https://whisperin.app' },
      { id: 'motiondeck', name: 'MotionDeck', tagline: 'Ship demos in minutes', url: 'https://motiondeck.app' },
      { id: 'konbato', name: 'Konbato', tagline: 'Drag. Drop. Done.', url: 'https://konbato.superutils.app' },
      { id: 'clipboardpro', name: 'ClipBoard Pro', tagline: 'Never lose a copy again', url: 'https://clipboardpro.superutils.app' },
      { id: 'shipmode', name: 'ShipMode', tagline: 'Enter focus. Ship faster.', url: 'https://shipmode.app' },
    ],
    comingSoon: [
      { id: 'magiccursor', name: 'MagicCursor', tagline: 'AI writing in any app' },
      { id: 'demonchat', name: 'DemonChat', tagline: 'All your AI chats in one app' },
      { id: 'markshot', name: 'MarkShot', tagline: 'Capture. Annotate. Share.' },
      { id: 'rocketprompt', name: 'RocketPrompt', tagline: 'Your prompts, ready to launch.' },
      { id: 'screenseek', name: 'ScreenSeek', tagline: 'Organize your screenshots.' },
    ],
  },
} as const

export type PricingTier = typeof CONFIG.pricing[number]
export type AppInfo = typeof CONFIG.apps.live[number]
