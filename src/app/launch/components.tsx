'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Zap,
  Check,
  ArrowRight,
  Loader2,
  Mic,
  Video,
  Repeat,
  ClipboardCopy,
  Sparkles,
  FileText,
  Shield,
  Command,
  Clock,
  Search,
} from 'lucide-react'
import { CONFIG } from '@/lib/config'

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
}

// Hero Section with Animations
export function HeroSection({ waitlistCount }: { waitlistCount: number }) {
  return (
    <section className="relative pt-12 pb-16 px-4 overflow-hidden">
      {/* Animated background glow */}
      <motion.div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#d4ff00]/5 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
      />

      <div className="max-w-4xl mx-auto text-center relative">
        {/* Logo */}
        <motion.div
          className="flex items-center justify-center gap-2 mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="bg-[#d4ff00]/10 p-2 rounded-xl border border-[#d4ff00]/20"
            whileHover={{ scale: 1.1, rotate: 10 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <Zap className="w-6 h-6 text-[#d4ff00]" fill="currentColor" />
          </motion.div>
          <span className="text-2xl font-bold text-white">SuperUtils</span>
        </motion.div>

        {/* Early Bird Badge */}
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#d4ff00]/10 border border-[#d4ff00]/20 text-sm mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
        >
          <motion.div
            animate={{ rotate: [0, 15, -15, 0] }}
            transition={{ repeat: Infinity, duration: 2, repeatDelay: 3 }}
          >
            <Clock className="w-4 h-4 text-[#d4ff00]" />
          </motion.div>
          <span className="text-[#d4ff00] font-medium">Early Bird: $99 (ends at PH launch)</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          10 Mac Utilities.{' '}
          <motion.span
            className="text-[#d4ff00] inline-block"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, type: 'spring', stiffness: 150 }}
          >
            One Price.
          </motion.span>
          <br />
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            Lifetime Access.
          </motion.span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          Voice-to-text, screen recording, file conversion, clipboard manager — all the tools builders need.
          <span className="text-white font-medium"> No subscriptions. No BS.</span>
        </motion.p>

        {/* Countdown */}
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <p className="text-zinc-500 text-sm mb-4">Launching on Product Hunt in:</p>
          <CountdownTimer />
        </motion.div>

        {/* Waitlist Form */}
        <motion.div
          className="max-w-lg mx-auto mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <WaitlistForm waitlistCount={waitlistCount} />
        </motion.div>

        {/* Social Proof */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-6 text-sm text-zinc-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
        >
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ rotate: [0, 20, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, repeatDelay: 2 }}
            >
              <Sparkles className="w-4 h-4 text-[#d4ff00]" />
            </motion.div>
            <span>From the maker of Konbato (30k Reddit views)</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// Section Header with Animation
export function SectionHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <motion.div
      className="text-center mb-12"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-3xl font-bold mb-4">{title}</h2>
      <p className="text-zinc-400">{subtitle}</p>
    </motion.div>
  )
}

// Animated Notice Box
export function NoticeBox({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      className="mt-6 max-w-2xl mx-auto p-4 rounded-xl bg-[#d4ff00]/5 border border-[#d4ff00]/20"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2 }}
      whileHover={{ borderColor: 'rgba(212, 255, 0, 0.4)' }}
    >
      {children}
    </motion.div>
  )
}

// Countdown Timer Component
export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const launchDate = new Date(CONFIG.launchDate).getTime()

    const timer = setInterval(() => {
      const now = new Date().getTime()
      const distance = launchDate - now

      if (distance < 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        clearInterval(timer)
        return
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  if (!mounted) return null

  return (
    <motion.div
      className="flex items-center justify-center gap-3 sm:gap-4"
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
    >
      {[
        { value: timeLeft.days, label: 'Days' },
        { value: timeLeft.hours, label: 'Hours' },
        { value: timeLeft.minutes, label: 'Min' },
        { value: timeLeft.seconds, label: 'Sec' },
      ].map((item, idx) => (
        <motion.div
          key={idx}
          className="text-center"
          variants={scaleIn}
          transition={{ duration: 0.4, delay: idx * 0.1 }}
        >
          <motion.div
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center overflow-hidden"
            whileHover={{ scale: 1.05, borderColor: 'rgba(212, 255, 0, 0.3)' }}
          >
            <AnimatePresence mode="popLayout">
              <motion.span
                key={item.value}
                className="text-2xl sm:text-3xl font-bold text-white font-mono"
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {String(item.value).padStart(2, '0')}
              </motion.span>
            </AnimatePresence>
          </motion.div>
          <span className="text-xs text-zinc-500 mt-1 block">{item.label}</span>
        </motion.div>
      ))}
    </motion.div>
  )
}

// Waitlist Form Component
export function WaitlistForm({ waitlistCount }: { waitlistCount: number }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      const data = await res.json()

      if (res.ok) {
        setStatus('success')
        setMessage(data.message || 'You\'re on the list! Check your email for confirmation.')
        setEmail('')
      } else {
        setStatus('error')
        setMessage(data.error || 'Something went wrong')
      }
    } catch {
      setStatus('error')
      setMessage('Network error. Please try again.')
    }
  }

  if (status === 'success') {
    return (
      <motion.div
        className="flex flex-col items-center justify-center gap-3 py-6 px-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, type: 'spring' }}
      >
        <motion.div
          className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        >
          <Check className="w-6 h-6 text-emerald-400" />
        </motion.div>
        <div className="text-center">
          <p className="text-emerald-400 font-semibold text-lg">You're on the list!</p>
          <p className="text-zinc-400 text-sm mt-1">We'll email you when we launch with your 30% discount code.</p>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.form
      className="flex flex-col gap-3 w-full"
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={status === 'loading'}
          className="flex-1 px-5 py-4 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-600 focus:ring-2 focus:ring-[#d4ff00]/20 transition-all disabled:opacity-50"
        />
        <motion.button
          type="submit"
          disabled={status === 'loading'}
          className="px-8 py-4 rounded-xl bg-[#d4ff00] hover:bg-[#c4ef00] text-black font-bold transition-all flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-50"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {status === 'loading' ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              Get 30% Off
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </motion.button>
      </div>
      <AnimatePresence>
        {status === 'error' && (
          <motion.p
            className="text-red-400 text-sm text-center"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {message}
          </motion.p>
        )}
      </AnimatePresence>
      <p className="text-zinc-500 text-sm text-center">
        Join {waitlistCount > 0 ? `${waitlistCount}+` : ''} {waitlistCount === 1 ? 'builder' : 'builders'} on the waitlist. No spam, ever.
      </p>
    </motion.form>
  )
}

// App Icon Component
export const appIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  whisperin: Mic,
  motiondeck: Video,
  konbato: Repeat,
  clipboardpro: ClipboardCopy,
  magiccursor: Sparkles,
  noteai: FileText,
  shipmode: Shield,
  markshot: Command,
  rocketprompt: Sparkles,
  thundersearch: Search,
}

// Pricing Card Component
export function PricingCard({ tier, index = 0 }: { tier: typeof CONFIG.pricing[number]; index?: number }) {
  return (
    <motion.div
      className={`relative rounded-2xl border p-6 ${
        tier.popular
          ? 'border-[#d4ff00]/50 bg-[#d4ff00]/5'
          : 'border-zinc-800 bg-zinc-900/50'
      }`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{
        y: -5,
        boxShadow: tier.popular
          ? '0 20px 40px rgba(212, 255, 0, 0.15)'
          : '0 20px 40px rgba(0, 0, 0, 0.3)',
      }}
    >
      {tier.badge && (
        <motion.div
          className="absolute -top-3 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 + index * 0.1, type: 'spring', stiffness: 200 }}
        >
          <span className="px-3 py-1 rounded-full bg-[#d4ff00] text-black text-xs font-bold">
            {tier.badge}
          </span>
        </motion.div>
      )}

      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-white mb-1">{tier.name}</h3>
        <p className="text-zinc-500 text-sm">{tier.subtitle}</p>
      </div>

      <div className="text-center mb-6">
        {tier.originalPriceDisplay && (
          <motion.div
            className="text-zinc-500 line-through text-lg mb-1"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            {tier.originalPriceDisplay}
          </motion.div>
        )}
        <motion.div
          className="text-4xl font-bold text-white"
          initial={{ scale: 0.5, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 150 }}
        >
          {tier.priceDisplay}
        </motion.div>
        <div className="text-zinc-500 text-sm mt-1">
          One-time payment
        </div>
      </div>

      <ul className="space-y-3 mb-6">
        {tier.features.map((feature, idx) => (
          <motion.li
            key={idx}
            className="flex items-start gap-2 text-sm text-zinc-300"
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 + idx * 0.05 }}
          >
            <Check className="w-4 h-4 text-[#d4ff00] flex-shrink-0 mt-0.5" />
            {feature}
          </motion.li>
        ))}
      </ul>

      <motion.button
        disabled
        className={`w-full py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
          tier.popular
            ? 'bg-[#d4ff00] text-black cursor-not-allowed opacity-60'
            : 'bg-zinc-800 text-white cursor-not-allowed opacity-60'
        }`}
        whileHover={{ scale: 1.02 }}
      >
        <Clock className="w-4 h-4" />
        Available Dec 23
      </motion.button>
    </motion.div>
  )
}

// Apps Grid Component
export function AppsGrid() {
  return (
    <>
      {/* Live Apps */}
      <div className="mb-8">
        <motion.div
          className="flex items-center gap-2 mb-4"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <motion.span
            className="w-2 h-2 rounded-full bg-[#d4ff00]"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          />
          <span className="text-sm font-medium text-[#d4ff00]">Available Now</span>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {CONFIG.apps.live.map((app, idx) => {
            const Icon = appIcons[app.id] || Zap
            return (
              <motion.a
                key={app.id}
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-xl border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-900 hover:border-zinc-700 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -3, borderColor: 'rgba(212, 255, 0, 0.3)' }}
              >
                <div className="flex items-start gap-4">
                  <motion.div
                    className="w-12 h-12 rounded-xl flex items-center justify-center bg-[#d4ff00]/10 text-[#d4ff00]"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.div>
                  <div>
                    <h3 className="font-bold text-white group-hover:text-[#d4ff00] transition-colors">{app.name}</h3>
                    <p className="text-sm text-zinc-500">{app.tagline}</p>
                  </div>
                </div>
              </motion.a>
            )
          })}
        </div>
      </div>

      {/* Coming Soon Apps */}
      {CONFIG.apps.comingSoon && CONFIG.apps.comingSoon.length > 0 && (
        <div>
          <motion.div
            className="flex items-center gap-2 mb-4"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="w-2 h-2 rounded-full bg-zinc-500 animate-pulse"></span>
            <span className="text-sm font-medium text-zinc-500">Coming Soon</span>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {CONFIG.apps.comingSoon.map((app: any, idx: number) => {
              const Icon = appIcons[app.id] || Zap
              return (
                <motion.div
                  key={app.id}
                  className="p-4 rounded-xl border border-zinc-800/50 bg-zinc-900/30"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + idx * 0.08 }}
                  whileHover={{ scale: 1.02, borderColor: 'rgba(212, 255, 0, 0.2)' }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-zinc-800 text-zinc-500">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-medium text-zinc-300 text-sm">{app.name}</h3>
                      <p className="text-xs text-zinc-600">{app.tagline}</p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      )}
    </>
  )
}

// Launch Hero - Countdown + Notify Me (primary) + Disabled Buy (secondary)
export function LaunchHero({ waitlistCount }: { waitlistCount: number }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'launch' }),
      })

      const data = await res.json()

      if (res.ok) {
        setStatus('success')
        setEmail('')
      } else {
        setStatus('error')
        setMessage(data.error || 'Something went wrong')
      }
    } catch {
      setStatus('error')
      setMessage('Network error. Please try again.')
    }
  }

  return (
    <section className="relative pt-8 pb-16 px-4 overflow-hidden">
      {/* Animated background glow */}
      <motion.div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-[#d4ff00]/5 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
      />

      <div className="max-w-2xl mx-auto text-center relative">
        {/* Status Badge */}
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/20 border border-orange-500/30 text-sm mb-6"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <motion.span
            className="w-2 h-2 rounded-full bg-orange-400"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          />
          <span className="text-orange-400 font-medium">Launching Soon</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Lifetime access opens at{' '}
          <span className="text-[#d4ff00]">Dec 23, 9:00 AM MYT</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="text-lg text-zinc-400 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          You're early. Get notified the moment we go live.
        </motion.p>

        {/* Countdown */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <CountdownTimer />
        </motion.div>

        {/* Primary CTA: Notify Form */}
        {status === 'success' ? (
          <motion.div
            className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Check className="w-8 h-8 text-emerald-400 mx-auto mb-3" />
            <p className="text-emerald-400 font-semibold">You'll be notified!</p>
            <p className="text-zinc-400 text-sm mt-1">We'll ping you instantly when we go live.</p>
          </motion.div>
        ) : (
          <motion.form
            onSubmit={handleSubmit}
            className="max-w-md mx-auto mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={status === 'loading'}
                className="flex-1 px-5 py-4 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4ff00]/50 focus:ring-2 focus:ring-[#d4ff00]/20 transition-all disabled:opacity-50"
              />
              <motion.button
                type="submit"
                disabled={status === 'loading'}
                className="px-6 py-4 rounded-xl bg-[#d4ff00] hover:bg-[#c4ef00] text-black font-bold transition-all flex items-center gap-2 whitespace-nowrap disabled:opacity-50"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {status === 'loading' ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    Notify Me
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </motion.button>
            </div>
            {status === 'error' && (
              <p className="text-red-400 text-sm text-center mt-2">{message}</p>
            )}
          </motion.form>
        )}

        {/* Disabled Buy Button */}
        <motion.div
          className="max-w-md mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <button
            disabled
            className="w-full py-4 rounded-xl bg-zinc-800 text-zinc-500 font-semibold flex items-center justify-center gap-2 cursor-not-allowed"
          >
            <Clock className="w-5 h-5" />
            Buy Lifetime — Opens Dec 23
          </button>
          <p className="text-zinc-600 text-sm mt-3">
            Local-first • No tracking • Built for Apple Silicon
          </p>
        </motion.div>
      </div>
    </section>
  )
}

// Launch Pricing - Shows tiers with disabled buttons
export function LaunchPricing() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {CONFIG.pricing.map((tier, index) => (
        <motion.div
          key={tier.id}
          className={`relative rounded-2xl border p-6 ${
            tier.popular
              ? 'border-[#d4ff00]/50 bg-[#d4ff00]/5'
              : 'border-zinc-800 bg-zinc-900/50'
          }`}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ y: -5 }}
        >
          {tier.badge && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <span className="px-3 py-1 rounded-full bg-[#d4ff00] text-black text-xs font-bold">
                {tier.badge}
              </span>
            </div>
          )}

          <div className="text-center mb-4">
            <h3 className="text-xl font-bold text-white">{tier.name}</h3>
            <p className="text-zinc-500 text-sm">{tier.subtitle}</p>
          </div>

          <div className="text-center mb-4">
            {tier.originalPriceDisplay && (
              <div className="text-zinc-500 line-through">{tier.originalPriceDisplay}</div>
            )}
            <div className="text-4xl font-bold text-white">{tier.priceDisplay}</div>
            <div className="text-zinc-500 text-sm">one-time</div>
          </div>

          <ul className="space-y-2 mb-6">
            {tier.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-zinc-300">
                <Check className="w-4 h-4 text-[#d4ff00] flex-shrink-0 mt-0.5" />
                {feature}
              </li>
            ))}
          </ul>

          <button
            disabled
            className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 cursor-not-allowed ${
              tier.popular
                ? 'bg-[#d4ff00]/50 text-black/60'
                : 'bg-zinc-800 text-zinc-500'
            }`}
          >
            <Clock className="w-4 h-4" />
            Opens Dec 23
          </button>
        </motion.div>
      ))}
    </div>
  )
}
