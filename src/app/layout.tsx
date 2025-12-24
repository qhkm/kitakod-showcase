import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://superutils.app'),
  title: '9 Mac Apps. One Price. Yours Forever. | SuperUtils',
  description: '9 essential Mac utilities in one bundle. Voice-to-text, clipboard history, screen recording, AI writing, and more. $99 lifetime access, no subscriptions.',
  keywords: ['Mac apps', 'productivity', 'lifetime license', 'voice to text', 'clipboard manager', 'screen recorder', 'AI writing', 'offline apps'],
  robots: 'index, follow',
  openGraph: {
    title: '9 Mac Apps. One Price. Yours Forever.',
    description: 'Get all 9 essential Mac utilities in one bundle. Lifetime access for $99, no subscriptions ever.',
    type: 'website',
    url: 'https://superutils.app',
    images: [
      {
        url: '/superutils-logo.jpg',
        width: 500,
        height: 500,
        alt: 'SuperUtils - 9 Mac Apps Bundle',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '9 Mac Apps. One Price. Yours Forever.',
    description: 'Get all 9 essential Mac utilities. Lifetime access for $99, no subscriptions.',
    images: ['/superutils-logo.jpg'],
    creator: '@qhkmdev9',
  },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  alternates: {
    canonical: 'https://superutils.app',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}

        {/* JSON-LD Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'SuperUtils',
              url: 'https://superutils.app',
              logo: 'https://superutils.app/superutils-logo.jpg',
              description: '9 essential Mac utilities in one bundle. Lifetime access for one-time payment.',
              sameAs: [
                'https://twitter.com/qhkmdev9',
              ],
              contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'Customer Service',
                email: 'support@kitakodventures.com',
              },
            }),
          }}
        />

        {/* JSON-LD Software Application Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: 'SuperUtils Bundle',
              description: '9 essential Mac utilities. Local-first, privacy-focused. Lifetime access.',
              image: 'https://superutils.app/superutils-logo.jpg',
              applicationCategory: 'Productivity',
              operatingSystem: 'macOS',
              offers: {
                '@type': 'Offer',
                price: '99',
                priceCurrency: 'USD',
                description: 'Lifetime Access - One-time payment',
              },
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.8',
                ratingCount: '150',
              },
            }),
          }}
        />
      </body>
    </html>
  )
}
