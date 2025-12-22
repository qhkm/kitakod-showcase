'use client'

import { useEffect, useRef, useState } from 'react'
import {
  Mic,
  ClipboardCopy,
  Video,
  FileText,
  Repeat,
  Zap,
  Sparkles,
  Command,
  Star,
  Check,
  ArrowRight,
  ChevronRight,
  Apple,
  Download,
  Github,
  Twitter,
  LifeBuoy,
  Menu,
  X,
  Loader2,
  Shield,
  Search,
  Clock
} from 'lucide-react'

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
    <div className="w-full">
      <form className="flex flex-col sm:flex-row gap-3 w-full" onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={status === 'loading'}
          className="flex-1 px-4 py-3.5 rounded-full bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-600 focus:ring-2 focus:ring-white/10 transition-all disabled:opacity-50 text-center sm:text-left"
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="px-6 py-3.5 rounded-full bg-white hover:bg-zinc-100 text-black font-semibold transition-all flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-50"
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
      {status === 'error' && (
        <p className="text-red-400 text-sm mt-3 text-center">{message}</p>
      )}
    </div>
  )
}

// App data - with free tier limits for clarity
const APPS = [
  {
    id: 'whisper',
    name: 'WhisperIn',
    tagline: 'Talk 3x faster than typing',
    description: 'Turn voice notes into clean text inside any app. Works offline, in 99 languages.',
    useCase: 'Turn voice notes into clean text inside any app',
    icon: Mic,
    features: ['100% offline', '99 languages', 'Works everywhere'],
    freeTier: '5,000 words/month',
    proTier: 'Unlimited transcription',
    status: 'live',
    link: 'https://whisperin.app'
  },
  {
    id: 'motion',
    name: 'MotionDeck',
    tagline: 'Ship demos in minutes',
    description: 'Record a demo in 2 minutes, export polished video with auto-zoom effects.',
    useCase: 'Record a demo in 2 minutes, export polished video',
    icon: Video,
    features: ['Auto-zoom', '4K export', 'No watermark'],
    freeTier: '720p export',
    proTier: '4K + no watermark',
    status: 'live',
    link: 'https://motiondeck.app'
  },
  {
    id: 'clipboard',
    name: 'ClipBoard Pro',
    tagline: 'Never lose a copy again',
    description: 'Access everything you\'ve copied. Searchable history with auto-hide for sensitive data.',
    useCase: 'Never lose anything you copy',
    icon: ClipboardCopy,
    features: ['Smart search', 'Privacy-first', 'Instant access'],
    freeTier: '20 clips',
    proTier: 'Unlimited + smart search',
    status: 'live',
    link: 'https://clipboardpro.superutils.app'
  },
  {
    id: 'shipmode',
    name: 'ShipMode',
    tagline: 'Stay focused. Get more done.',
    description: 'Block distracting sites and apps. Schedule focus sessions, track your productivity.',
    useCase: 'Block distractions and stay productive',
    icon: Shield,
    features: ['App blocker', 'Focus timer', 'Streaks'],
    freeTier: 'Basic blocking',
    proTier: 'Schedules + streaks',
    status: 'live',
    link: 'https://shipmode.app'
  },
  {
    id: 'cursor',
    name: 'MagicCursor',
    tagline: 'AI writing in any app',
    description: 'Select any text, press a hotkey, and let AI rewrite, translate, or improve it instantly.',
    useCase: 'AI-enhance any text with one hotkey',
    icon: Sparkles,
    features: ['Universal AI', 'One hotkey', 'Use your own API key'],
    freeTier: '50 actions/day',
    proTier: 'Unlimited + custom prompts',
    status: 'coming-soon',
    link: '#'
  },
  {
    id: 'demonchat',
    name: 'DemonChat',
    tagline: 'All your AI chats in one app',
    description: 'One native client for ChatGPT, Claude, Gemini. Switch models mid-conversation.',
    useCase: 'Chat with any AI model in one native app',
    icon: FileText,
    features: ['Multi-model', 'Native app', 'Use your own API key'],
    freeTier: '100 messages/day',
    proTier: 'Unlimited + export',
    status: 'live',
    link: '#'
  },
  {
    id: 'screenseek',
    name: 'ScreenSeek',
    tagline: 'Organize your screenshots.',
    description: 'Auto-organizes, tags, and lets you search your captures instantly.',
    useCase: 'Find any screenshot in seconds',
    icon: Search,
    features: ['Auto-organize', 'Smart search', 'Quick access'],
    freeTier: '100 screenshots',
    proTier: 'Unlimited + OCR search',
    status: 'live',
    link: '#'
  },
  {
    id: 'quickshot',
    name: 'QuickShot',
    tagline: 'Capture. Annotate. Share.',
    description: 'Screenshot any window, add arrows and blur sensitive info. Share instantly.',
    useCase: 'Annotate and share screenshots instantly',
    icon: Command,
    features: ['Instant capture', 'Quick annotate', 'Privacy blur'],
    freeTier: '10 annotations/day',
    proTier: 'Unlimited + all features',
    status: 'live',
    link: '#'
  },
  {
    id: 'rocketprompt',
    name: 'RocketPrompt',
    tagline: 'Your prompts, ready to launch.',
    description: 'Save and instantly paste your best AI prompts. Never rewrite the same prompt twice.',
    useCase: 'Launch your best prompts instantly',
    icon: Sparkles,
    features: ['Prompt library', 'Quick paste', 'Variables'],
    freeTier: '20 prompts',
    proTier: 'Unlimited + variables',
    status: 'live',
    link: '#'
  }
]

// Concrete use cases
const USE_CASES = [
  {
    title: 'Voice to Text',
    desc: 'Dictate notes, emails, and messages 3x faster than typing',
    icon: Mic,
    app: 'WhisperIn'
  },
  {
    title: 'Screen Recording',
    desc: 'Record tutorials and demos with auto-zoom effects',
    icon: Video,
    app: 'MotionDeck'
  },
  {
    title: 'Clipboard History',
    desc: 'Access everything you\'ve copied, instantly searchable',
    icon: ClipboardCopy,
    app: 'ClipBoard Pro'
  },
  {
    title: 'Focus Mode',
    desc: 'Block distracting sites and apps to stay productive',
    icon: Shield,
    app: 'ShipMode'
  },
  {
    title: 'AI Writing',
    desc: 'Rewrite, translate, or improve any text instantly',
    icon: Sparkles,
    app: 'MagicCursor'
  },
  {
    title: 'Prompt Library',
    desc: 'Save and instantly paste your best AI prompts',
    icon: Zap,
    app: 'RocketPrompt'
  }
]


// Spotlight Card Component
function SpotlightCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const divRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [opacity, setOpacity] = useState(0)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return
    const rect = divRef.current.getBoundingClientRect()
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/40 ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px transition duration-300 z-10"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(255,255,255,0.1), transparent 40%)`
        }}
      />
      <div className="relative z-20 h-full">{children}</div>
    </div>
  )
}

// Animated Background
function AnimatedBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-grid-white bg-[size:50px_50px] [mask-image:linear-gradient(to_bottom,white,transparent_90%)] opacity-10" />
      </div>
      <div className="absolute inset-0 opacity-[0.02] mix-blend-overlay noise-texture" />
    </div>
  )
}

// Shooting Stars - exact copy from original
function ShootingStars() {
  const [mounted, setMounted] = useState(false)
  const [meteors, setMeteors] = useState<Array<{ left: string; animationDelay: string; animationDuration: string }>>([])
  const [stars, setStars] = useState<Array<{ top: string; left: string; opacity: number; size: string; animationDelay: string; animationDuration: string }>>([])

  useEffect(() => {
    // Generate random meteors
    const newMeteors = new Array(15).fill(true).map(() => ({
      left: Math.floor(Math.random() * 100) + '%',
      animationDelay: Math.random() * 3 + 0.2 + 's',
      animationDuration: Math.floor(Math.random() * 8 + 2) + 's',
    }))

    // Generate static twinkling stars
    const newStars = new Array(50).fill(true).map(() => ({
      top: Math.floor(Math.random() * 100) + '%',
      left: Math.floor(Math.random() * 100) + '%',
      opacity: Math.random() * 0.7 + 0.3,
      size: Math.random() * 2 + 1 + 'px',
      animationDelay: Math.random() * 5 + 's',
      animationDuration: Math.random() * 3 + 2 + 's',
    }))

    setMeteors(newMeteors)
    setStars(newStars)
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="absolute inset-0 -z-20 overflow-hidden pointer-events-none [mask-image:linear-gradient(to_bottom,white,transparent_80%)]">

      {/* Static Twinkling Stars */}
      {stars.map((star, idx) => (
        <div
          key={`star-${idx}`}
          className="absolute rounded-full bg-white animate-pulse"
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            opacity: star.opacity,
            animationDuration: star.animationDuration,
            animationDelay: star.animationDelay,
          }}
        />
      ))}

      {/* Meteors */}
      {meteors.map((meteor, idx) => (
        <span
          key={`meteor-${idx}`}
          className="absolute h-1 w-1 rounded-full bg-white animate-meteor"
          style={{
            top: '-50px',
            left: meteor.left,
            animationDelay: meteor.animationDelay,
            animationDuration: meteor.animationDuration,
            boxShadow: '0 0 4px 2px rgba(255,255,255,0.3)',
          }}
        >
          {/* Meteor Tail */}
          <div
            className="pointer-events-none absolute h-px w-24 bg-gradient-to-r from-white to-transparent"
            style={{
              top: '50%',
              left: '50%',
              transform: 'translateY(-50%)',
            }}
          />
        </span>
      ))}
    </div>
  )
}

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background text-slate-50 relative selection:bg-primary/20 selection:text-white overflow-x-hidden" style={{ backgroundImage: 'url(/images/section-bg.webp)', backgroundRepeat: 'repeat', backgroundSize: 'auto' }}>
      {/* Dark overlay to tone down background */}
      <div className="fixed inset-0 bg-black/60 z-0 pointer-events-none" />
      <div className="relative z-0">
        <AnimatedBackground />
      </div>

      <div className="relative z-10 w-screen md:w-auto">
        {/* Navbar */}
        <nav className="absolute top-0 left-0 w-full z-50 py-6">
          <div className="w-full pl-8 sm:pl-12 md:pl-16 lg:pl-20 xl:pl-24 pr-8 sm:pr-12 md:pr-16">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="bg-white/10 p-1.5 rounded-lg border border-white/10">
                  <Zap className="w-5 h-5 text-white" fill="currentColor" />
                </div>
                <span className="text-xl font-bold tracking-tight text-white">SuperUtils</span>
              </div>
              <div className="hidden md:flex items-center gap-8">
                <a href="#apps" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Apps</a>
                <a href="#features" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Features</a>
                <a href="#pricing" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Pricing</a>
              </div>
              <div className="hidden md:flex items-center">
                <a href="#pricing" className="bg-[#d4ff00] hover:bg-[#c4ef00] text-black px-5 py-2 rounded-full text-sm font-semibold transition-all flex items-center gap-2 group">
                  Get Lifetime — $49
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>
              <button className="md:hidden text-slate-300 hover:text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                {isMobileMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
          {isMobileMenuOpen && (
            <div className="absolute top-full left-0 w-full bg-zinc-950 border-b border-white/10 md:hidden p-4 flex flex-col gap-4 shadow-2xl z-50">
              <a href="#apps" className="text-slate-300 hover:text-white py-2" onClick={() => setIsMobileMenuOpen(false)}>Apps</a>
              <a href="#features" className="text-slate-300 hover:text-white py-2" onClick={() => setIsMobileMenuOpen(false)}>Features</a>
              <a href="#pricing" className="text-slate-300 hover:text-white py-2" onClick={() => setIsMobileMenuOpen(false)}>Pricing</a>
              <a href="#pricing" className="bg-[#d4ff00] text-black py-3 rounded-xl font-semibold w-full text-center" onClick={() => setIsMobileMenuOpen(false)}>Get Lifetime — $49</a>
            </div>
          )}
        </nav>

        <main>
          {/* Hero Section */}
          <section className="relative h-dvh md:min-h-screen overflow-hidden z-10" style={{ backgroundColor: '#030303' }}>
            <ShootingStars />

            {/* Full-width background image */}
            <div className="absolute inset-0 z-0" style={{ backgroundColor: '#030303' }}>
              <img
                src="/images/superutils-bg.webp"
                alt="SuperUtils apps showcase"
                className="w-full h-full object-cover object-center"
                width={1920}
                height={1080}
                loading="lazy"
                decoding="async"
                sizes="(max-width: 640px) 640px, (max-width: 1280px) 1280px, 1920px"
                srcSet="/images/superutils-bg-640w.webp 640w, /images/superutils-bg-1280w.webp 1280w, /images/superutils-bg.webp 1920w"
              />
            </div>

            {/* Dark mask for mobile readability */}
            <div className="absolute inset-0 z-5 bg-black/80 md:bg-black/40 lg:bg-black/20 pointer-events-none" />

            {/* Bottom fade transition */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-black/80 z-20 pointer-events-none" />

            {/* Content overlay */}
            <div className="relative z-10 h-dvh md:min-h-screen flex items-center md:items-start">
              <div className="w-full pt-20 pb-16 sm:pt-24 md:pt-28 md:pb-24 px-4 sm:px-8 md:pl-16 lg:pl-20 xl:pl-24">
                <div className="max-w-lg lg:max-w-xl">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/50 border border-white/10 text-sm text-zinc-400 mb-8 backdrop-blur-sm">
                    <span className="w-2 h-2 rounded-full bg-[#d4ff00] animate-pulse"></span>
                    Early Bird Lifetime — $49 (ends at Product Hunt launch)
                  </div>

                  <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 sm:mb-6 leading-tight">
                    9 essential Mac utilities. <span className="text-[#d4ff00]">One local-first bundle.</span>
                  </h1>

                  <p className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-400 max-w-xl mb-8 sm:mb-10 leading-relaxed">
                    Works 100% offline. Privacy-focused. <span className="text-white font-medium">Get lifetime access during launch</span> — after Jan 1, SuperUtils switches to subscription pricing.
                  </p>

                  <div className="flex flex-col sm:flex-row items-start gap-4 mb-6">
                    <a href="#pricing" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#d4ff00] hover:bg-[#c4ef00] text-black font-bold transition-all group shadow-lg shadow-[#d4ff00]/30">
                      Get Lifetime — $49
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </a>
                    <a href="#apps" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-zinc-700 hover:border-zinc-500 bg-black/30 backdrop-blur-sm text-white font-medium transition-all group">
                      See All Apps
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </a>
                  </div>

                  {/* Why SuperUtils - compact strip */}
                  <div className="mb-8 p-4 rounded-xl bg-black/40 border border-zinc-800 backdrop-blur-sm">
                    <p className="text-xs text-zinc-500 uppercase tracking-wider mb-3">Why SuperUtils</p>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="flex items-center gap-2 text-zinc-300">
                        <Check className="w-4 h-4 text-[#d4ff00] flex-shrink-0" />
                        <span>Lifetime during launch</span>
                      </div>
                      <div className="flex items-center gap-2 text-zinc-300">
                        <Check className="w-4 h-4 text-[#d4ff00] flex-shrink-0" />
                        <span>Works 100% offline</span>
                      </div>
                      <div className="flex items-center gap-2 text-zinc-300">
                        <Check className="w-4 h-4 text-[#d4ff00] flex-shrink-0" />
                        <span>Your data stays on your Mac</span>
                      </div>
                      <div className="flex items-center gap-2 text-zinc-300">
                        <Check className="w-4 h-4 text-[#d4ff00] flex-shrink-0" />
                        <span>9 apps, one price</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-3 sm:gap-x-6 sm:gap-y-3 text-xs sm:text-sm text-slate-500">
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#d4ff00]" />
                      <span>8 apps available now · 1 shipping soon</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4" />
                      <span>30-day money-back guarantee</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Apps Grid - All 9 apps in one section */}
          <section id="apps" className="py-12 sm:py-20 md:py-28 lg:py-32 relative z-10 overflow-hidden">
            {/* Top fade transition */}
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/80 to-transparent z-0 pointer-events-none" />
            {/* Bottom fade transition */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/80 to-transparent z-0 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              {/* Glowing light rays effect */}
              <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#d4ff00]/30 rounded-full filter blur-3xl opacity-30" />
                <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-[#d4ff00]/20 rounded-full filter blur-3xl opacity-20" />
              </div>

              {/* Section Header - Setapp style */}
              <div className="text-center mb-16">
                <p className="text-sm text-[#d4ff00] font-medium uppercase tracking-wider mb-4">What you get with SuperUtils</p>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                  With a single payment, you get <span className="text-[#d4ff00]">9 essential Mac utilities</span> for life.
                </h2>
                <p className="text-zinc-400 text-lg max-w-2xl mx-auto">Voice-to-text, clipboard history, screen recording, focus mode, AI writing, and more. No subscriptions. No tracking. Just software that works.</p>
              </div>

              {/* All Apps Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {APPS.map((app) => (
                  <SpotlightCard key={app.id} className="group transition-all duration-300 hover:shadow-lg hover:shadow-[#d4ff00]/20">
                    <div className="p-6 h-full flex flex-col">
                      {/* Status Badge */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-[#d4ff00]/10 text-[#d4ff00] group-hover:scale-110 transition-all duration-300">
                          <app.icon className="w-5 h-5" />
                        </div>
                        <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                          app.status === 'live'
                            ? 'bg-[#d4ff00]/20 text-[#d4ff00] border border-[#d4ff00]/30'
                            : 'bg-zinc-800 text-zinc-400 border border-zinc-700'
                        }`}>
                          {app.status === 'live' ? 'Available Now' : 'Shipping Soon'}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold mb-1 text-white">{app.name}</h3>
                      <p className="text-sm font-medium text-[#d4ff00] mb-3">{app.tagline}</p>
                      <p className="text-zinc-400 leading-relaxed text-sm mb-4 flex-1">{app.description}</p>

                      {/* Features */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {app.features.map((feat) => (
                          <span key={feat} className="text-xs px-2 py-1 rounded-md bg-zinc-800/50 text-zinc-400 border border-zinc-700/50">
                            {feat}
                          </span>
                        ))}
                      </div>

                      {/* Status indicator */}
                      <div className={`flex items-center justify-center gap-2 py-2.5 px-5 rounded-full text-sm ${
                        app.status === 'live'
                          ? 'bg-[#d4ff00]/10 text-[#d4ff00] border border-[#d4ff00]/30'
                          : 'border border-zinc-700 text-zinc-400'
                      }`}>
                        {app.status === 'live' ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>Available Now</span>
                          </>
                        ) : (
                          <>
                            <Clock className="w-4 h-4" />
                            <span>Shipping Soon</span>
                          </>
                        )}
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </section>

          {/* Use Cases - Concrete builder workflows */}
          <section id="features" className="py-12 sm:py-16 md:py-20 lg:py-24 relative overflow-hidden">
            {/* Top fade transition */}
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/80 to-transparent z-0 pointer-events-none" />
            {/* Bottom fade transition */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/80 to-transparent z-0 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold mb-4">
                  What you can <span className="text-[#d4ff00]">do with it</span>
                </h2>
                <p className="text-zinc-400 max-w-xl mx-auto">Stop juggling separate apps. One bundle covers your daily workflow.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {USE_CASES.map((useCase, idx) => (
                  <div key={idx} className="group relative p-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-900 hover:border-[#d4ff00]/30 transition-all duration-300">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-[#d4ff00]/10 text-[#d4ff00] flex-shrink-0">
                        <useCase.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold mb-1 text-white">{useCase.title}</h3>
                        <p className="text-zinc-400 text-sm mb-2">{useCase.desc}</p>
                        <p className="text-xs text-zinc-600">via {useCase.app}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Pricing - Single Bundle Offer */}
          <section id="pricing" className="py-12 sm:py-16 md:py-20 lg:py-24 relative overflow-hidden">
            {/* Top fade transition */}
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/80 to-transparent z-0 pointer-events-none" />
            {/* Bottom fade transition */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/80 to-transparent z-0 pointer-events-none" />

            <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-5xl font-bold mb-4">
                  Pay once during launch. <span className="text-[#d4ff00]">Own forever.</span>
                </h2>
                <p className="text-zinc-400">Lifetime is limited-time. After Jan 1, SuperUtils becomes subscription-only.</p>
              </div>

              {/* Single Bundle Card */}
              <div className="p-8 md:p-10 rounded-2xl border-2 border-[#d4ff00]/50 bg-zinc-900/50 relative overflow-hidden">
                {/* Badge */}
                <div className="absolute top-4 right-4">
                  <span className="text-xs px-3 py-1 rounded-full bg-[#d4ff00] text-black font-bold">EARLY BIRD</span>
                </div>

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2 text-white">Lifetime Bundle</h3>
                  <div className="flex items-baseline justify-center gap-3 mb-2">
                    <span className="text-5xl md:text-6xl font-bold text-[#d4ff00]">$49</span>
                    <span className="text-xl text-zinc-500 line-through">$99</span>
                  </div>
                  <p className="text-zinc-400">One payment. Yours forever.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-[#d4ff00] flex-shrink-0" />
                    <span className="text-white">All 9 apps included</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-[#d4ff00] flex-shrink-0" />
                    <span className="text-white">Works 100% offline</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-[#d4ff00] flex-shrink-0" />
                    <span className="text-white">No tracking or telemetry</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-[#d4ff00] flex-shrink-0" />
                    <span className="text-white">All future updates</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-[#d4ff00] flex-shrink-0" />
                    <span className="text-white">Your data stays local</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-[#d4ff00] flex-shrink-0" />
                    <span className="text-white">30-day money-back</span>
                  </div>
                </div>

                <a href="/prelaunch" className="flex items-center justify-center gap-2 w-full py-4 px-6 rounded-full bg-[#d4ff00] hover:bg-[#c4ef00] text-black font-bold text-lg transition-all shadow-lg shadow-[#d4ff00]/30">
                  Get Lifetime — $49
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>

              {/* Pricing Timeline */}
              <div className="mt-8 p-6 rounded-xl bg-zinc-900/50 border border-zinc-800">
                <p className="text-sm text-zinc-500 uppercase tracking-wider mb-4 text-center">Pricing Timeline</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                  <div className="p-4 rounded-lg bg-[#d4ff00]/10 border border-[#d4ff00]/30">
                    <p className="text-[#d4ff00] font-bold mb-1">Now — Early Bird</p>
                    <p className="text-2xl font-bold text-white">$49</p>
                    <p className="text-xs text-zinc-500 mt-1">Until PH launch</p>
                  </div>
                  <div className="p-4 rounded-lg bg-zinc-800/50 border border-zinc-700">
                    <p className="text-zinc-400 font-medium mb-1">After PH Launch</p>
                    <p className="text-2xl font-bold text-white">$99</p>
                    <p className="text-xs text-zinc-500 mt-1">Until Dec 31</p>
                  </div>
                  <div className="p-4 rounded-lg bg-zinc-800/50 border border-zinc-700">
                    <p className="text-zinc-400 font-medium mb-1">From Jan 1</p>
                    <p className="text-lg font-bold text-white">Subscription</p>
                    <p className="text-xs text-zinc-500 mt-1">Lifetime discontinued</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section id="faq" className="py-12 sm:py-16 md:py-20 lg:py-24 relative overflow-hidden">
            {/* Top fade transition */}
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/80 to-transparent z-0 pointer-events-none" />
            {/* Bottom fade transition */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/80 to-transparent z-0 pointer-events-none" />

            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Frequently Asked <span className="text-[#d4ff00]">Questions</span>
                </h2>
              </div>

              <div className="space-y-6">
                {/* FAQ 1 */}
                <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800">
                  <h3 className="text-lg font-bold text-white mb-3">What's included in the bundle?</h3>
                  <p className="text-zinc-400 mb-3">9 Mac utility apps:</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-zinc-400">
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#d4ff00] flex-shrink-0" /> WhisperIn — voice-to-text</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#d4ff00] flex-shrink-0" /> MotionDeck — screen recording</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#d4ff00] flex-shrink-0" /> ClipBoard Pro — clipboard history</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#d4ff00] flex-shrink-0" /> ShipMode — focus mode</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#d4ff00] flex-shrink-0" /> DemonChat — AI chat client</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#d4ff00] flex-shrink-0" /> ScreenSeek — screenshot organizer</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#d4ff00] flex-shrink-0" /> QuickShot — screenshot annotation</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#d4ff00] flex-shrink-0" /> RocketPrompt — prompt library</li>
                    <li className="flex items-center gap-2"><Clock className="w-4 h-4 text-zinc-500 flex-shrink-0" /> MagicCursor — AI writing <span className="text-xs text-zinc-500">(shipping soon)</span></li>
                  </ul>
                </div>

                {/* FAQ 2 */}
                <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800">
                  <h3 className="text-lg font-bold text-white mb-2">How do the AI-powered apps work?</h3>
                  <p className="text-zinc-400">Apps like DemonChat and MagicCursor support both cloud APIs (OpenAI, Claude, Gemini) and local AI via Ollama — so you can run models entirely on your Mac with zero internet. You bring your own API key or run locally — we never see your data or charge extra for AI usage.</p>
                </div>

                {/* FAQ 3 */}
                <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800">
                  <h3 className="text-lg font-bold text-white mb-2">Will the apps work offline?</h3>
                  <p className="text-zinc-400">Yes. All apps work 100% offline. Your data stays on your Mac — no cloud sync, no tracking, no telemetry. The only exception is AI features which require internet to reach the API (but your data still never touches our servers).</p>
                </div>

                {/* FAQ 4 */}
                <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800">
                  <h3 className="text-lg font-bold text-white mb-2">What happens after January 1?</h3>
                  <p className="text-zinc-400">After Jan 1, 2025, we're switching to subscription pricing and discontinuing lifetime licenses. If you buy during the launch period, you keep lifetime access forever — your license never expires, and you'll continue receiving all future updates.</p>
                </div>

                {/* FAQ 5 */}
                <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800">
                  <h3 className="text-lg font-bold text-white mb-2">Can I get a refund?</h3>
                  <p className="text-zinc-400">Absolutely. We offer a 30-day money-back guarantee, no questions asked. If SuperUtils isn't right for you, just email us and we'll refund you in full.</p>
                </div>

                {/* FAQ 6 */}
                <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800">
                  <h3 className="text-lg font-bold text-white mb-2">Do I get future updates?</h3>
                  <p className="text-zinc-400">Yes. Your lifetime license includes all future updates to all 9 apps. When we add new features or apps to the bundle, you get them automatically at no extra cost.</p>
                </div>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 relative overflow-hidden">
            {/* Top fade transition */}
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/80 to-transparent z-0 pointer-events-none" />

            <div className="max-w-4xl mx-auto rounded-[2.5rem] border border-zinc-800 bg-zinc-900/50 backdrop-blur-xl py-8 sm:py-12 md:py-16 px-4 sm:px-6 text-center relative overflow-hidden z-10">
              <div className="relative z-10">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">Lifetime access ends soon.</h2>
                <p className="text-zinc-400 mb-8 max-w-lg mx-auto text-lg">
                  After Jan 1, SuperUtils becomes subscription-only. Lock in lifetime access now.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto mb-6">
                  <a href="/prelaunch" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#d4ff00] hover:bg-[#c4ef00] text-black font-bold transition-all group shadow-lg shadow-[#d4ff00]/30">
                    Get Lifetime — $49
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-zinc-500">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-[#d4ff00]" />
                    <span>Works 100% offline</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#d4ff00]" />
                    <span>30-day money-back guarantee</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t border-zinc-900 bg-black pt-12 sm:pt-16 md:pt-20 pb-6 sm:pb-8 md:pb-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 sm:gap-12 mb-12 sm:mb-16">
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center gap-2 mb-4">
                  <Zap className="w-6 h-6 text-[#d4ff00]" fill="currentColor" />
                  <span className="text-xl font-bold text-white">SuperUtils</span>
                </div>
                <p className="text-zinc-500 max-w-sm mb-6">
                  Essential Mac utilities. 9 apps. One bundle.
                </p>
                <div className="flex gap-4">
                  <a href="#" className="p-2 rounded-full bg-zinc-900 hover:bg-zinc-800 transition-colors text-zinc-500 hover:text-white">
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a href="#" className="p-2 rounded-full bg-zinc-900 hover:bg-zinc-800 transition-colors text-zinc-500 hover:text-white">
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>
              <div>
                <h4 className="font-bold mb-6 text-white">Bundle</h4>
                <ul className="space-y-4 text-sm text-zinc-500">
                  <li><a href="#apps" className="hover:text-white transition-colors">All 9 Apps</a></li>
                  <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
                  <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-6 text-white">Company</h4>
                <ul className="space-y-4 text-sm text-zinc-500">
                  <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                </ul>
              </div>
            </div>
            <div className="pt-4 sm:pt-6 md:pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4 text-xs sm:text-sm text-zinc-500">
              <p>© 2025 SuperUtils. All rights reserved.</p>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 hover:text-zinc-300 cursor-pointer">
                  <span className="w-2 h-2 rounded-full bg-[#d4ff00]"></span>
                  <span>All Systems Operational</span>
                </div>
                <a href="mailto:support@kitakodventures.com" className="hover:text-zinc-300 flex items-center gap-2">
                  <LifeBuoy className="w-4 h-4" /> Support
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
