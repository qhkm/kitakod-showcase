import type { Metadata } from 'next'
import { getCloudflareContext } from '@opennextjs/cloudflare'
import { Zap } from 'lucide-react'
import {
  LaunchHero,
  LaunchPricing,
  AppsGrid,
  SectionHeader,
} from './components'

export const metadata: Metadata = {
  title: 'SuperUtils Product Launch - Dec 23 | Lifetime Access $99',
  description: 'Join the Product Hunt launch of SuperUtils. 9 Mac utilities with lifetime access for $99. No subscriptions ever. Limited-time early bird pricing.',
  keywords: ['Product Hunt', 'Mac apps', 'product launch', 'lifetime license', 'early access'],
  openGraph: {
    title: 'SuperUtils Launches Dec 23 - 9 Mac Apps',
    description: 'Be first to get 9 essential Mac utilities. Early bird pricing: $99 lifetime access.',
    url: 'https://superutils.app/launch',
    type: 'website',
    images: [
      {
        url: '/superutils-logo.jpg',
        width: 500,
        height: 500,
        alt: 'SuperUtils Product Launch',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'SuperUtils Launches Dec 23',
    description: '9 Mac apps, one price. Lifetime access for $99.',
    creator: '@qhkmdev9',
  },
  alternates: {
    canonical: 'https://superutils.app/launch',
  },
}

// Force dynamic rendering to access D1 at runtime
export const dynamic = 'force-dynamic'

// Fetch waitlist count from D1
async function getWaitlistCount(): Promise<number> {
  try {
    const { env } = await getCloudflareContext({ async: true })
    const db = env.DB

    const result = await db
      .prepare('SELECT COUNT(*) as count FROM download_leads WHERE source = ?')
      .bind('superutils')
      .first<{ count: number }>()

    return result?.count || 0
  } catch (error) {
    console.error('Failed to fetch waitlist count:', error)
    return 0
  }
}

export default async function LaunchPage() {
  const waitlistCount = await getWaitlistCount()

  return (
    <>
      {/* Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://superutils.app',
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Launch',
                item: 'https://superutils.app/launch',
              },
            ],
          }),
        }}
      />
      <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="p-6">
        <a href="/" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors">
          <Zap className="w-5 h-5 text-[#d4ff00]" />
          <span className="font-semibold">SuperUtils</span>
        </a>
      </header>

      {/* Hero - Countdown + Notify */}
      <LaunchHero waitlistCount={waitlistCount} />

      {/* Pricing Preview */}
      <section className="py-16 px-4 border-t border-zinc-900">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            title="Launch Pricing"
            subtitle="Lifetime access. One-time payment. No subscriptions."
          />
          <LaunchPricing />
        </div>
      </section>

      {/* Apps Grid */}
      <section className="py-16 px-4 border-t border-zinc-900">
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            title="9 Apps Included"
            subtitle="Native macOS utilities built for speed and privacy."
          />
          <AppsGrid />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-zinc-900">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-[#d4ff00]" />
            <span>SuperUtils by Kitakod Ventures</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="/" className="hover:text-white transition-colors">Home</a>
            <a href="mailto:support@kitakodventures.com" className="hover:text-white transition-colors">Support</a>
            <a href="https://x.com/qhkmdev9" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
    </>
  )
}
