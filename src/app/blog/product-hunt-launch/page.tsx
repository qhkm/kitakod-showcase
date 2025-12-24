'use client'

import { Zap, ArrowLeft, Twitter, Linkedin, Link2, Check, ArrowRight, Loader2, Facebook, Instagram } from 'lucide-react'
import { useState } from 'react'

// Waitlist Form Component
function WaitlistForm() {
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
        setMessage(data.message || 'Welcome to the waitlist!')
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
      <div className="flex items-center justify-center gap-2 py-4 px-4 sm:px-6 rounded-full bg-[#d4ff00]/10 border border-[#d4ff00]/20 text-[#d4ff00] text-sm sm:text-base">
        <Check className="w-5 h-5 flex-shrink-0" />
        <span className="font-medium">{message}</span>
      </div>
    )
  }

  return (
    <form className="flex flex-col sm:flex-row gap-3 w-full" onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        disabled={status === 'loading'}
        className="flex-1 px-4 py-3 rounded-full bg-zinc-900 border border-zinc-700 text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-500 focus:ring-2 focus:ring-white/10 transition-all disabled:opacity-50 text-sm"
      />
      <button
        type="submit"
        disabled={status === 'loading'}
        className="px-5 py-3 rounded-full bg-[#d4ff00] hover:bg-[#d4ff00]/90 text-black font-semibold transition-all flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-50 text-sm"
      >
        {status === 'loading' ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <>
            Join Waitlist
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  )
}

export default function ProductHuntLaunchPost() {
  const [copied, setCopied] = useState(false)

  const copyLink = () => {
    navigator.clipboard.writeText('https://superutils.app/blog/product-hunt-launch')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-zinc-900">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <a href="/" className="flex items-center gap-2">
              <div className="bg-white/10 p-1.5 rounded-lg border border-white/10">
                <Zap className="w-5 h-5 text-white" fill="currentColor" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">SuperUtils</span>
            </a>
            <a href="/" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Back to home
            </a>
          </div>
        </div>
      </header>

      {/* Article */}
      <article className="max-w-3xl mx-auto px-4 py-16">
        {/* Meta */}
        <div className="flex items-center gap-4 text-sm text-zinc-500 mb-6">
          <time dateTime="2025-12-19">December 19, 2025</time>
          <span>•</span>
          <span>3 min read</span>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
          We're Launching on Product Hunt!
        </h1>

        {/* Subtitle */}
        <p className="text-xl text-zinc-400 mb-10 leading-relaxed">
          After weeks of building in public, SuperUtils is ready. One toolkit, built for builders. Launching soon.
        </p>

        {/* Featured Image / PH Embed */}
        <div className="mb-12 flex justify-center">
          <div
            style={{
              fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
              border: '1px solid rgb(224, 224, 224)',
              borderRadius: '12px',
              padding: '20px',
              maxWidth: '500px',
              background: 'rgb(255, 255, 255)',
              boxShadow: 'rgba(0, 0, 0, 0.05) 0px 2px 8px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <img
                alt="SuperUtils"
                src="https://ph-files.imgix.net/6e1bde14-48ee-4ecd-803a-4fc58d019896.png?auto=format&fit=crop&w=80&h=80"
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '8px',
                  objectFit: 'cover',
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: '1 1 0%', minWidth: '0px' }}>
                <h3
                  style={{
                    margin: '0px',
                    fontSize: '18px',
                    fontWeight: 600,
                    color: 'rgb(26, 26, 26)',
                    lineHeight: 1.3,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  SuperUtils
                </h3>
                <p
                  style={{
                    margin: '4px 0px 0px',
                    fontSize: '14px',
                    color: 'rgb(102, 102, 102)',
                    lineHeight: 1.4,
                  }}
                >
                  One Toolkit. Built for Builders
                </p>
              </div>
            </div>
            <a
              href="https://www.producthunt.com/products/superutils?embed=true&utm_source=embed&utm_medium=post_embed"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                marginTop: '12px',
                padding: '8px 16px',
                background: 'rgb(255, 97, 84)',
                color: 'rgb(255, 255, 255)',
                textDecoration: 'none',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: 600,
              }}
            >
              Check it out on Product Hunt →
            </a>
          </div>
        </div>

        {/* Waitlist CTA - Top */}
        <div className="mb-12 p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800">
          <p className="text-lg font-semibold text-white mb-2 text-center">Get notified when we launch</p>
          <p className="text-zinc-400 text-sm mb-4 text-center">Join the waitlist for early access and exclusive discounts.</p>
          <WaitlistForm />
        </div>

        {/* Content */}
        <div className="prose prose-invert prose-lg max-w-none">
          <h2 className="text-2xl font-bold mt-12 mb-4 text-white">The Problem We're Solving</h2>
          <p className="text-zinc-300 leading-relaxed mb-6">
            As indie hackers and builders, we use dozens of small utilities every day. Voice-to-text apps.
            Clipboard managers. Screen recorders. File converters. Each one requires a separate subscription,
            a separate login, and a separate mental overhead.
          </p>
          <p className="text-zinc-300 leading-relaxed mb-6">
            We got tired of juggling 10 different apps. So we built one toolkit that covers the entire workflow.
          </p>

          <h2 className="text-2xl font-bold mt-12 mb-4 text-white">What's Inside SuperUtils</h2>
          <p className="text-zinc-300 leading-relaxed mb-6">
            SuperUtils is a bundle of 10 macOS apps designed for people who ship:
          </p>

          <p className="text-[#d4ff00] font-semibold text-sm mb-3">Live Now</p>
          <div className="grid gap-4 my-4">
            <div className="p-4 rounded-xl bg-zinc-900/50 border border-[#d4ff00]/30">
              <h3 className="font-semibold text-white mb-1">WhisperIn</h3>
              <p className="text-zinc-400 text-sm">Talk 3x faster than typing. 100% offline, 99 languages.</p>
            </div>
            <div className="p-4 rounded-xl bg-zinc-900/50 border border-[#d4ff00]/30">
              <h3 className="font-semibold text-white mb-1">MotionDeck</h3>
              <p className="text-zinc-400 text-sm">Ship demos in minutes. Auto-zoom, 4K export, free forever.</p>
            </div>
            <div className="p-4 rounded-xl bg-zinc-900/50 border border-[#d4ff00]/30">
              <h3 className="font-semibold text-white mb-1">Konbato</h3>
              <p className="text-zinc-400 text-sm">Drag. Drop. Done. 100+ formats, batch convert, offline.</p>
            </div>
            <div className="p-4 rounded-xl bg-zinc-900/50 border border-[#d4ff00]/30">
              <h3 className="font-semibold text-white mb-1">ClipBoard Pro</h3>
              <p className="text-zinc-400 text-sm">Never lose a copy again. Unlimited history, smart search.</p>
            </div>
          </div>

          <p className="text-zinc-500 font-semibold text-sm mb-3 mt-8">Coming Soon</p>
          <div className="grid gap-4 my-4">
            <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800">
              <h3 className="font-semibold text-white mb-1">MagicCursor</h3>
              <p className="text-zinc-400 text-sm">AI writing in any app. Select text, press hotkey, let AI enhance it.</p>
            </div>
            <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800">
              <h3 className="font-semibold text-white mb-1">NoteAI</h3>
              <p className="text-zinc-400 text-sm">Think out loud, stay organized. Voice-first notes with AI tagging.</p>
            </div>
            <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800">
              <h3 className="font-semibold text-white mb-1">ThunderSearch</h3>
              <p className="text-zinc-400 text-sm">Find it. Fast. Visual search within screenshots and videos.</p>
            </div>
            <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800">
              <h3 className="font-semibold text-white mb-1">ShipMode</h3>
              <p className="text-zinc-400 text-sm">Enter focus. Ship faster. Block distractions, track focus hours.</p>
            </div>
            <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800">
              <h3 className="font-semibold text-white mb-1">MarkShot</h3>
              <p className="text-zinc-400 text-sm">Capture. Annotate. Share. Screenshot tool with instant markup.</p>
            </div>
            <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800">
              <h3 className="font-semibold text-white mb-1">RocketPrompt</h3>
              <p className="text-zinc-400 text-sm">Your prompts, ready to launch. AI prompt library with quick paste.</p>
            </div>
          </div>

          <h2 className="text-2xl font-bold mt-12 mb-4 text-white">Why Local-First?</h2>
          <p className="text-zinc-300 leading-relaxed mb-6">
            Every SuperUtils app runs locally on your Mac. No cloud uploads. No subscriptions. No tracking.
            Your data stays on your machine, and the apps work even when you're offline.
          </p>
          <p className="text-zinc-300 leading-relaxed mb-6">
            In a world where everything is SaaS, we believe some tools should just work without an internet connection.
          </p>

          <h2 className="text-2xl font-bold mt-12 mb-4 text-white">Support Us on Launch Day</h2>
          <p className="text-zinc-300 leading-relaxed mb-6">
            If SuperUtils sounds useful to you, we'd really appreciate your support when we launch.
            Get notified on Product Hunt, share with a friend, or just download the free apps now — it all helps.
          </p>

          <div className="my-10 p-6 rounded-2xl bg-gradient-to-r from-[#d4ff00]/10 to-transparent border border-[#d4ff00]/20">
            <p className="text-lg font-semibold text-white mb-4">Ready to try SuperUtils?</p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://www.producthunt.com/products/superutils"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#ff6154] hover:bg-[#ff6154]/90 text-white font-semibold transition-all"
              >
                Get Notified on Product Hunt
              </a>
              <a
                href="/"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-zinc-100 text-black font-semibold transition-all"
              >
                Download Free Apps
              </a>
            </div>
          </div>

          <p className="text-zinc-300 leading-relaxed mb-6">
            Thanks for being part of this journey. Let's build something great together.
          </p>

          {/* Social Follow CTA */}
          <div className="my-10 p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800">
            <p className="text-lg font-semibold text-white mb-2">Stay in the loop</p>
            <p className="text-zinc-400 text-sm mb-6">Follow us for updates, new app releases, and behind-the-scenes content.</p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://www.producthunt.com/@superutilsapp"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#ff6154] hover:bg-[#ff6154]/90 text-white font-medium text-sm transition-all"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13.604 8.4h-3.405V12h3.405c.995 0 1.801-.806 1.801-1.801 0-.993-.806-1.799-1.801-1.799zM12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zm1.604 14.4h-3.405V18H7.801V6h5.804c2.319 0 4.2 1.88 4.2 4.199 0 2.321-1.881 4.201-4.201 4.201z"/>
                </svg>
                Product Hunt
              </a>
              <a
                href="https://twitter.com/superutilsapp"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-800 hover:bg-zinc-700 text-white font-medium text-sm transition-all"
              >
                <Twitter className="w-4 h-4" />
                Twitter
              </a>
              <a
                href="https://threads.net/@superutilsapp"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-800 hover:bg-zinc-700 text-white font-medium text-sm transition-all"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/>
                </svg>
                Threads
              </a>
              <a
                href="https://facebook.com/superutilsapp"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-800 hover:bg-zinc-700 text-white font-medium text-sm transition-all"
              >
                <Facebook className="w-4 h-4" />
                Facebook
              </a>
              <a
                href="https://instagram.com/superutilsapp"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-800 hover:bg-zinc-700 text-white font-medium text-sm transition-all"
              >
                <Instagram className="w-4 h-4" />
                Instagram
              </a>
              <a
                href="https://www.linkedin.com/company/superutilsapp/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-800 hover:bg-zinc-700 text-white font-medium text-sm transition-all"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Waitlist CTA - Bottom */}
          <div className="my-10 p-6 rounded-2xl bg-gradient-to-r from-[#d4ff00]/10 to-transparent border border-[#d4ff00]/20">
            <p className="text-lg font-semibold text-white mb-2 text-center">Don't miss the launch</p>
            <p className="text-zinc-400 text-sm mb-4 text-center">Get early access + exclusive launch discounts.</p>
            <WaitlistForm />
          </div>

          <p className="text-zinc-400 mt-8">
            — The SuperUtils Team
          </p>
        </div>

        {/* Share */}
        <div className="mt-16 pt-8 border-t border-zinc-800">
          <p className="text-sm text-zinc-500 mb-4">Share this post</p>
          <div className="flex gap-3">
            <a
              href={`https://twitter.com/intent/tweet?text=SuperUtils%20is%20live%20on%20Product%20Hunt!%20One%20toolkit%20for%20builders.&url=https://superutils.app/blog/product-hunt-launch`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-zinc-900 hover:bg-zinc-800 transition-colors text-zinc-400 hover:text-white"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=https://superutils.app/blog/product-hunt-launch`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-zinc-900 hover:bg-zinc-800 transition-colors text-zinc-400 hover:text-white"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <button
              onClick={copyLink}
              className="p-3 rounded-full bg-zinc-900 hover:bg-zinc-800 transition-colors text-zinc-400 hover:text-white"
            >
              {copied ? <Check className="w-5 h-5 text-green-500" /> : <Link2 className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </article>

      {/* Footer */}
      <footer className="border-t border-zinc-900 py-8">
        <div className="max-w-4xl mx-auto px-4 text-center text-sm text-zinc-500">
          <p>© 2025 SuperUtils. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
