import type { Metadata } from 'next'
import Link from 'next/link'
import { Zap } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Privacy Policy - SuperUtils',
  description: 'SuperUtils privacy policy. We prioritize your privacy with 100% offline-first apps.',
  robots: 'index, follow',
  alternates: {
    canonical: 'https://superutils.app/privacy',
  },
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="p-6 border-b border-zinc-900">
        <div className="max-w-4xl mx-auto">
          <Link href="/" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-8">
            <Zap className="w-5 h-5 text-[#d4ff00]" />
            <span className="font-semibold">SuperUtils</span>
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
          <div className="prose prose-invert max-w-none text-zinc-300">
            <p className="text-lg mb-6">
              Last updated: December 23, 2024
            </p>

            <h2 className="text-2xl font-bold text-white mt-8 mb-4">Overview</h2>
            <p className="mb-4">
              SuperUtils is built on privacy-first principles. Our applications are designed to work 100% offline with all data stored locally on your Mac.
            </p>

            <h2 className="text-2xl font-bold text-white mt-8 mb-4">Data Collection</h2>
            <p className="mb-4">
              <strong>What we collect:</strong>
            </p>
            <ul className="list-disc list-inside mb-4 space-y-2">
              <li>Email address during signup (for license and support purposes only)</li>
              <li>License key and activation details</li>
              <li>No personal usage data or behavioral analytics</li>
              <li>No tracking cookies or telemetry</li>
            </ul>

            <h2 className="text-2xl font-bold text-white mt-8 mb-4">Data Storage</h2>
            <p className="mb-4">
              <strong>100% Offline-First:</strong> All application data is stored locally on your Mac in your home directory. We do not sync data to servers, upload to cloud, or track your activity.
            </p>
            <p className="mb-4">
              Example data stored locally:
            </p>
            <ul className="list-disc list-inside mb-4 space-y-2">
              <li>ClipBoard Pro: Local clipboard history database</li>
              <li>ShipMode: Blocked sites and focus session records</li>
              <li>WhisperIn: Voice transcription history</li>
            </ul>

            <h2 className="text-2xl font-bold text-white mt-8 mb-4">License Activation</h2>
            <p className="mb-4">
              When you activate a license, we store:
            </p>
            <ul className="list-disc list-inside mb-4 space-y-2">
              <li>Your license key (locally)</li>
              <li>Device ID (to prevent license sharing)</li>
              <li>Activation date</li>
            </ul>
            <p className="mb-4">
              This is the minimum data required to prevent license abuse while maintaining your privacy.
            </p>

            <h2 className="text-2xl font-bold text-white mt-8 mb-4">Third-Party Services</h2>
            <p className="mb-4">
              We use the following third-party services:
            </p>
            <ul className="list-disc list-inside mb-4 space-y-2">
              <li><strong>Stripe</strong> for payment processing (see Stripe privacy policy)</li>
              <li><strong>Cloudflare</strong> for website hosting and DDoS protection</li>
              <li><strong>Lemon Squeezy</strong> for license management (for Pro tier users only)</li>
            </ul>
            <p className="mb-4">
              These services only receive the minimum data necessary for their function.
            </p>

            <h2 className="text-2xl font-bold text-white mt-8 mb-4">Your Rights</h2>
            <p className="mb-4">
              You have the right to:
            </p>
            <ul className="list-disc list-inside mb-4 space-y-2">
              <li>Request a copy of your personal data</li>
              <li>Request deletion of your data</li>
              <li>Opt-out of promotional emails</li>
              <li>Deactivate your license at any time</li>
            </ul>
            <p className="mb-4">
              Contact us at <a href="mailto:support@kitakodventures.com" className="text-[#d4ff00] hover:text-[#c4ef00]">support@kitakodventures.com</a> to exercise these rights.
            </p>

            <h2 className="text-2xl font-bold text-white mt-8 mb-4">Security</h2>
            <p className="mb-4">
              We take security seriously:
            </p>
            <ul className="list-disc list-inside mb-4 space-y-2">
              <li>All data transmission uses HTTPS encryption</li>
              <li>License keys are HMAC-signed to prevent tampering</li>
              <li>No passwords stored; license activation uses device-based validation</li>
              <li>No access to your clipboard, files, or personal documents</li>
            </ul>

            <h2 className="text-2xl font-bold text-white mt-8 mb-4">Changes to This Policy</h2>
            <p className="mb-4">
              We may update this privacy policy. We will notify users of significant changes via email to the address associated with their license.
            </p>

            <h2 className="text-2xl font-bold text-white mt-8 mb-4">Contact Us</h2>
            <p className="mb-4">
              If you have questions about this privacy policy, contact us at:
            </p>
            <p className="mb-4">
              <strong>Kitakod Ventures</strong><br />
              Email: <a href="mailto:support@kitakodventures.com" className="text-[#d4ff00] hover:text-[#c4ef00]">support@kitakodventures.com</a>
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-900 py-8 px-4">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-[#d4ff00]" />
            <span>SuperUtils by Kitakod Ventures</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <a href="mailto:support@kitakodventures.com" className="hover:text-white transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
