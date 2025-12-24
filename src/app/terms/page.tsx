import type { Metadata } from 'next'
import Link from 'next/link'
import { Zap } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Terms of Service - SuperUtils',
  description: 'SuperUtils Terms of Service. Learn about usage rights, license terms, and our policies.',
  robots: 'index, follow',
  alternates: {
    canonical: 'https://superutils.app/terms',
  },
}

export default function TermsPage() {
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
          <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
          <div className="prose prose-invert max-w-none text-zinc-300">
            <p className="text-lg mb-6">
              Last updated: December 23, 2024
            </p>

            <h2 className="text-2xl font-bold text-white mt-8 mb-4">1. License Grant</h2>
            <p className="mb-4">
              By purchasing SuperUtils, you receive a lifetime, non-exclusive, non-transferable license to use the 9 applications included in the bundle as they currently exist (100% offline-first form).
            </p>
            <ul className="list-disc list-inside mb-4 space-y-2">
              <li><strong>Lifetime License:</strong> One-time payment grants perpetual use of current apps (offline functionality)</li>
              <li><strong>Updates:</strong> You are entitled to all future updates to core offline functionality at no additional cost</li>
              <li><strong>Cloud Features Not Included:</strong> Any future cloud-based features added to SuperUtils are not included in lifetime licenses and may require separate payment</li>
              <li><strong>Single User:</strong> License is for personal use on devices you own</li>
              <li><strong>Free Trial:</strong> All apps are available free to test thoroughly before purchasing</li>
            </ul>

            <h2 className="text-2xl font-bold text-white mt-8 mb-4">2. Acceptable Use</h2>
            <p className="mb-4">
              You agree not to:
            </p>
            <ul className="list-disc list-inside mb-4 space-y-2">
              <li>Share your license key with others</li>
              <li>Activate the same license on more than one device simultaneously</li>
              <li>Reverse-engineer, decompile, or modify the applications</li>
              <li>Use the software for commercial purposes without written permission</li>
              <li>Circumvent security features or license protection mechanisms</li>
            </ul>

            <h2 className="text-2xl font-bold text-white mt-8 mb-4">3. Restrictions After Jan 1, 2025</h2>
            <p className="mb-4">
              <strong>Important:</strong> After January 1, 2025, lifetime licenses will no longer be available. Pricing will transition to a subscription model.
            </p>
            <p className="mb-4">
              If you purchased before January 1, 2025, your lifetime license remains valid and you keep perpetual access.
            </p>

            <h2 className="text-2xl font-bold text-white mt-8 mb-4">4. Free Trial & No Refund Policy</h2>
            <p className="mb-4">
              <strong>Test Before You Buy:</strong>
            </p>
            <ul className="list-disc list-inside mb-4 space-y-2">
              <li>All 9 apps are available completely free to download and test</li>
              <li>You can evaluate full functionality before making any purchase</li>
              <li>We encourage you to test thoroughly to ensure SuperUtils is right for you</li>
              <li>No refunds are offered after purchase since you have the opportunity to test everything for free beforehand</li>
              <li>If you have questions before purchasing, contact <a href="mailto:support@kitakodventures.com" className="text-[#d4ff00]">support@kitakodventures.com</a></li>
            </ul>

            <h2 className="text-2xl font-bold text-white mt-8 mb-4">5. Disclaimer of Warranties</h2>
            <p className="mb-4">
              The software is provided "AS IS" without warranties of any kind. We do not guarantee:
            </p>
            <ul className="list-disc list-inside mb-4 space-y-2">
              <li>Uninterrupted or error-free operation</li>
              <li>Compatibility with all macOS versions</li>
              <li>Specific results or outcomes</li>
            </ul>
            <p className="mb-4">
              We are not liable for any indirect, incidental, or consequential damages resulting from use of the software.
            </p>

            <h2 className="text-2xl font-bold text-white mt-8 mb-4">6. License Deactivation</h2>
            <p className="mb-4">
              You can deactivate your license at any time. Deactivation:
            </p>
            <ul className="list-disc list-inside mb-4 space-y-2">
              <li>Frees the device for relicensing</li>
              <li>Does not refund your purchase</li>
              <li>Removes access to the licensed applications</li>
            </ul>

            <h2 className="text-2xl font-bold text-white mt-8 mb-4">7. License Revocation</h2>
            <p className="mb-4">
              We reserve the right to revoke your license if you:
            </p>
            <ul className="list-disc list-inside mb-4 space-y-2">
              <li>Violate these terms</li>
              <li>Abuse or exploit security vulnerabilities</li>
              <li>Share your license key</li>
              <li>Use the software illegally</li>
            </ul>

            <h2 className="text-2xl font-bold text-white mt-8 mb-4">8. Intellectual Property</h2>
            <p className="mb-4">
              All software, design, and content are the exclusive property of Kitakod Ventures. You do not own the software; you have a license to use it.
            </p>

            <h2 className="text-2xl font-bold text-white mt-8 mb-4">9. Updates and Changes</h2>
            <p className="mb-4">
              We may update the software or these terms at any time. Continued use implies acceptance of updates.
            </p>
            <p className="mb-4">
              <strong>Future Updates - Cloud Features:</strong> Your lifetime license covers the current 9 apps in their 100% offline-first form. While all current apps work completely offline with zero cloud requirements, future updates may include optional cloud-based features (such as cloud sync, backup, or collaboration tools).
            </p>
            <p className="mb-4">
              <strong>Important:</strong> Any future cloud features added to SuperUtils will NOT be included in lifetime licenses purchased at launch. Lifetime licenses guarantee:
            </p>
            <ul className="list-disc list-inside mb-4 space-y-2">
              <li>Perpetual access to all 9 apps as they exist today (100% offline)</li>
              <li>All future updates to core offline functionality</li>
              <li>No cloud features required to use any app</li>
            </ul>
            <p className="mb-4">
              If cloud features are added in the future, they will be available as optional add-ons (may include additional cost). The core offline functionality of all apps will always remain free and fully functional for lifetime license holders.
            </p>

            <h2 className="text-2xl font-bold text-white mt-8 mb-4">10. Governing Law</h2>
            <p className="mb-4">
              These terms are governed by the laws of the jurisdiction where Kitakod Ventures is incorporated.
            </p>

            <h2 className="text-2xl font-bold text-white mt-8 mb-4">11. Contact</h2>
            <p className="mb-4">
              For questions about these terms, contact us at:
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
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <a href="mailto:support@kitakodventures.com" className="hover:text-white transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
