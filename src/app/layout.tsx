import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://superutils.app'),
  title: 'SuperUtils - The Builder\'s Toolkit',
  description: 'One toolkit. Everything you need. Voice-to-text, clipboard history, screen recording, file conversion — 10 apps in one bundle.',
  keywords: ['builder toolkit', 'productivity apps', 'developer tools', 'whisper', 'clipboard manager', 'screen recorder', 'file converter'],
  openGraph: {
    title: 'SuperUtils - The Builder\'s Toolkit',
    description: 'One toolkit. Everything you need. 10 apps in one bundle for builders.',
    type: 'website',
    images: [
      {
        url: '/superutils-logo.jpg',
        width: 500,
        height: 500,
        alt: 'SuperUtils',
      },
    ],
  },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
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
      </body>
    </html>
  )
}
