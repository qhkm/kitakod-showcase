'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Zap, Check, ArrowRight, Loader2, Cpu, Lock, Sparkles } from 'lucide-react'

export default function WaitlistPage() {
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
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* Minimal header */}
      <header className="p-6">
        <a href="/" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors">
          <Zap className="w-5 h-5 text-[#d4ff00]" />
          <span className="font-semibold">SuperUtils</span>
        </a>
      </header>

      {/* Main content - centered */}
      <main className="flex-1 flex items-center justify-center px-4 pb-20">
        <div className="max-w-md w-full">
          {status === 'success' ? (
            <motion.div
              className="text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <motion.div
                className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
              >
                <Check className="w-8 h-8 text-emerald-400" />
              </motion.div>
              <h1 className="text-2xl font-bold mb-3">You're on the list!</h1>
              <p className="text-zinc-400 mb-6">
                We'll email you the moment we launch with your exclusive early access.
              </p>
              <a
                href="/"
                className="text-[#d4ff00] hover:underline"
              >
                ← Back to homepage
              </a>
            </motion.div>
          ) : (
            <>
              <motion.div
                className="text-center mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h1 className="text-3xl sm:text-4xl font-bold mb-4">
                  Get early access + launch pricing.
                </h1>
                <p className="text-zinc-400">
                  Be first to know when SuperUtils launches.
                </p>
              </motion.div>

              {/* Benefits */}
              <motion.ul
                className="space-y-3 mb-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                {[
                  { icon: Sparkles, text: 'Launch Lifetime offer (limited spots)' },
                  { icon: Cpu, text: 'Early access to upcoming apps' },
                  { icon: Lock, text: 'Local-first: fast, private, no accounts' },
                ].map((item, idx) => (
                  <motion.li
                    key={idx}
                    className="flex items-center gap-3 text-zinc-300"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + idx * 0.1 }}
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#d4ff00]/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-4 h-4 text-[#d4ff00]" />
                    </div>
                    {item.text}
                  </motion.li>
                ))}
              </motion.ul>

              {/* Form */}
              <motion.form
                onSubmit={handleSubmit}
                className="space-y-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={status === 'loading'}
                  className="w-full px-5 py-4 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4ff00]/50 focus:ring-2 focus:ring-[#d4ff00]/20 transition-all disabled:opacity-50 text-lg"
                />
                <motion.button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full px-8 py-4 rounded-xl bg-[#d4ff00] hover:bg-[#c4ef00] text-black font-bold transition-all flex items-center justify-center gap-2 text-lg disabled:opacity-50"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {status === 'loading' ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      Join Waitlist
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </motion.button>

                {status === 'error' && (
                  <p className="text-red-400 text-sm text-center">{message}</p>
                )}

                <p className="text-zinc-600 text-sm text-center">
                  No spam, ever. Unsubscribe anytime.
                </p>
              </motion.form>
            </>
          )}
        </div>
      </main>
    </div>
  )
}
