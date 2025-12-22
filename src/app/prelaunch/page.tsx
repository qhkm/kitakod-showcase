'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Zap,
  Check,
  ArrowRight,
  Loader2,
  Clock,
  Gift,
  Sparkles,
  CreditCard,
  Apple,
  HelpCircle,
  Mail,
} from 'lucide-react'
import { CONFIG } from '@/lib/config'

export default function PrelaunchPage() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handlePreOrder = async () => {
    setStatus('loading')

    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tierId: 'early-bird' }),
      })

      const data = await res.json()

      if (res.ok && data.url) {
        window.location.href = data.url
      } else {
        setStatus('error')
        setMessage(data.error || 'Something went wrong')
      }
    } catch {
      setStatus('error')
      setMessage('Network error. Please try again.')
    }
  }

  const faqs = [
    {
      q: 'When do I get my license?',
      a: 'Your license key will be emailed on Dec 23 when we launch.',
    },
    {
      q: 'Does it work offline?',
      a: 'Yes! All apps are local-first and work without internet.',
    },
    {
      q: 'Is there a refund policy?',
      a: 'Early bird pricing is final sale. Regular tiers have 30-day refunds.',
    },
    {
      q: 'What about Windows?',
      a: 'macOS only for now. Windows versions are on the roadmap.',
    },
  ]

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* Header */}
      <header className="p-6">
        <a href="/" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors">
          <Zap className="w-5 h-5 text-[#d4ff00]" />
          <span className="font-semibold">SuperUtils</span>
        </a>
      </header>

      {/* Hero */}
      <main className="flex-1 px-4 pb-12">
        <div className="max-w-2xl mx-auto">
          {/* Badges */}
          <motion.div
            className="flex flex-wrap items-center justify-center gap-3 mb-8"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/20 border border-orange-500/30 text-sm">
              <Clock className="w-4 h-4 text-orange-400" />
              <span className="text-orange-400 font-medium">Limited to first 50 customers</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-800 border border-zinc-700 text-xs text-zinc-400">
              <Apple className="w-3.5 h-3.5" />
              macOS only
            </span>
          </motion.div>

          {/* Headline */}
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Lock in the lowest launch price.
            </h1>
            <p className="text-lg text-zinc-400 max-w-xl mx-auto">
              SuperUtils is a local-first macOS toolkit of 10 utilities for builders.
              Pre-order now at the special launch price—before we move to subscription pricing.
            </p>
          </motion.div>

          {/* Price Card */}
          <motion.div
            className="rounded-2xl border border-[#d4ff00]/30 bg-[#d4ff00]/5 p-6 mb-8"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles className="w-5 h-5 text-[#d4ff00]" />
                  <span className="font-semibold text-[#d4ff00]">Launch Special</span>
                </div>
                <p className="text-zinc-400 text-sm">Lifetime access, one-time payment</p>
              </div>
              <div className="text-right">
                <div className="text-zinc-500 line-through text-lg">$99</div>
                <div className="text-4xl font-bold text-white">$49</div>
              </div>
            </div>

            <div className="border-t border-zinc-800 pt-4 mt-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                {[
                  'All 10 apps included',
                  '1 license key per app',
                  'Lifetime updates',
                  'Priority support',
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-zinc-300">
                    <Check className="w-4 h-4 text-[#d4ff00]" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-zinc-800 space-y-2">
              <p className="text-orange-400 text-sm font-medium flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Only 50 spots at this price
              </p>
              <p className="text-zinc-500 text-sm flex items-center gap-2">
                <Clock className="w-4 h-4" />
                After launch: subscription pricing ($9/month)
              </p>
            </div>
          </motion.div>

          {/* Pre-order Button */}
          <motion.div
            className="space-y-4 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <motion.button
              onClick={handlePreOrder}
              disabled={status === 'loading'}
              className="w-full px-8 py-4 rounded-xl bg-[#d4ff00] hover:bg-[#c4ef00] text-black font-bold transition-all flex items-center justify-center gap-2 text-lg disabled:opacity-50"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {status === 'loading' ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <CreditCard className="w-5 h-5" />
                  Pre-order Now — $49
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </motion.button>

            {status === 'error' && (
              <p className="text-red-400 text-sm text-center">{message}</p>
            )}

            <p className="text-zinc-600 text-xs text-center">
              License delivered via email on Dec 23. Early bird is final sale.
            </p>

            {/* Fallback CTA */}
            <div className="text-center pt-2">
              <a
                href="/waitlist"
                className="text-zinc-500 hover:text-zinc-300 text-sm transition-colors"
              >
                Not ready? <span className="underline">Join the waitlist instead</span>
              </a>
            </div>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            className="grid grid-cols-3 gap-4 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {[
              { icon: CreditCard, label: 'One-time payment' },
              { icon: Gift, label: 'Lifetime updates' },
              { icon: Zap, label: 'Instant delivery' },
            ].map((item, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-zinc-900/50">
                <item.icon className="w-5 h-5 text-zinc-500 mx-auto mb-1" />
                <span className="text-xs text-zinc-500">{item.label}</span>
              </div>
            ))}
          </motion.div>

          {/* What's included */}
          <motion.div
            className="mt-12 pt-12 border-t border-zinc-900"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-xl font-bold text-center mb-6">What's included</h2>
            <div className="grid grid-cols-2 gap-3">
              {[...CONFIG.apps.live, ...CONFIG.apps.comingSoon].map((app, idx) => {
                const isLive = idx < CONFIG.apps.live.length
                const liveApp = isLive ? CONFIG.apps.live[idx] : null

                return (
                  <a
                    key={app.id}
                    href={liveApp?.url || '#'}
                    target={liveApp ? '_blank' : undefined}
                    rel={liveApp ? 'noopener noreferrer' : undefined}
                    className={`p-3 rounded-lg bg-zinc-900/50 border border-zinc-800/50 transition-colors ${
                      isLive ? 'hover:border-[#d4ff00]/50 hover:bg-zinc-900' : 'cursor-default'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${isLive ? 'bg-[#d4ff00]' : 'bg-zinc-600'}`} />
                      <span className="text-sm text-zinc-300">{app.name}</span>
                      {isLive && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#d4ff00]/20 text-[#d4ff00]">LIVE</span>
                      )}
                    </div>
                    <p className="text-xs text-zinc-600 ml-4">{app.tagline}</p>
                  </a>
                )
              })}
            </div>
            <p className="text-center text-zinc-600 text-sm mt-4">
              5 apps live now • 5 coming soon
            </p>
          </motion.div>

          {/* FAQ */}
          <motion.div
            className="mt-12 pt-12 border-t border-zinc-900"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-xl font-bold text-center mb-6 flex items-center justify-center gap-2">
              <HelpCircle className="w-5 h-5 text-zinc-500" />
              Quick answers
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-zinc-900/50">
                  <p className="font-medium text-white mb-1">{faq.q}</p>
                  <p className="text-sm text-zinc-400">{faq.a}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-zinc-900">
        <div className="max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-[#d4ff00]" />
            <span>Made by Kitakod Ventures</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="mailto:support@kitakodventures.com" className="hover:text-white transition-colors flex items-center gap-1.5">
              <Mail className="w-4 h-4" />
              Support
            </a>
            <a href="/" className="hover:text-white transition-colors">Home</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
