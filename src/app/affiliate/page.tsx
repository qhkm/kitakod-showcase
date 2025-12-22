'use client'

import { useState, useEffect } from 'react'
import {
  Users,
  DollarSign,
  Check,
  Loader2,
  ArrowRight,
  Percent,
  Clock,
  BarChart3,
  X,
  AlertCircle,
} from 'lucide-react'
import Link from 'next/link'

// Use same-origin proxy to avoid CORS issues
const API_BASE = ''

// Password strength checker
function getPasswordStrength(password: string): {
  score: number
  label: string
  color: string
  checks: { label: string; passed: boolean }[]
} {
  const checks = [
    { label: 'At least 8 characters', passed: password.length >= 8 },
    { label: 'Contains uppercase letter', passed: /[A-Z]/.test(password) },
    { label: 'Contains lowercase letter', passed: /[a-z]/.test(password) },
    { label: 'Contains number', passed: /[0-9]/.test(password) },
    { label: 'Contains special character', passed: /[^A-Za-z0-9]/.test(password) },
  ]

  const score = checks.filter((c) => c.passed).length

  let label = 'Very Weak'
  let color = 'bg-red-500'

  if (score >= 5) {
    label = 'Strong'
    color = 'bg-emerald-500'
  } else if (score >= 4) {
    label = 'Good'
    color = 'bg-lime-500'
  } else if (score >= 3) {
    label = 'Fair'
    color = 'bg-yellow-500'
  } else if (score >= 2) {
    label = 'Weak'
    color = 'bg-orange-500'
  }

  return { score, label, color, checks }
}

// Email validation regex
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

export default function AffiliatePage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    companyName: '',
    websiteUrl: '',
    password: '',
    confirmPassword: '',
    website: '', // Honeypot field
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')
  const [showPasswordChecks, setShowPasswordChecks] = useState(false)
  const [formStartTime, setFormStartTime] = useState<number>(0)

  // Track when form interaction started (bot detection)
  useEffect(() => {
    setFormStartTime(Date.now())
  }, [])

  const passwordStrength = getPasswordStrength(formData.password)

  const validateForm = (): string | null => {
    // Honeypot check - if filled, it's a bot
    if (formData.website) {
      return null // Silently reject
    }

    // Time-based bot detection - if submitted too fast (< 3 seconds), likely a bot
    if (Date.now() - formStartTime < 3000) {
      return null // Silently reject
    }

    // Name validation
    if (formData.name.trim().length < 2) {
      return 'Please enter your full name'
    }

    // Email validation
    if (!EMAIL_REGEX.test(formData.email)) {
      return 'Please enter a valid email address'
    }

    // Website URL validation (if provided)
    if (formData.websiteUrl) {
      try {
        new URL(formData.websiteUrl)
      } catch {
        return 'Please enter a valid website URL (including https://)'
      }
    }

    // Password strength check - require at least 3 criteria
    if (passwordStrength.score < 3) {
      return 'Password is too weak. Please use a stronger password.'
    }

    // Password match
    if (formData.password !== formData.confirmPassword) {
      return 'Passwords do not match'
    }

    return null
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Honeypot check - silently pretend success for bots
    if (formData.website) {
      setStatus('success')
      setMessage('Application submitted! We\'ll review and get back to you within 24-48 hours.')
      return
    }

    const validationError = validateForm()
    if (validationError === null && formData.website) {
      // Bot detected, fake success
      setStatus('success')
      setMessage('Application submitted! We\'ll review and get back to you within 24-48 hours.')
      return
    }

    if (validationError) {
      setStatus('error')
      setMessage(validationError)
      return
    }

    setStatus('loading')

    try {
      const res = await fetch(`${API_BASE}/api/affiliates/apply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.toLowerCase().trim(),
          companyName: formData.companyName.trim() || undefined,
          websiteUrl: formData.websiteUrl.trim() || undefined,
          password: formData.password,
        }),
      })

      const data = await res.json()

      if (res.ok) {
        setStatus('success')
        setMessage('Application submitted! We\'ll review and get back to you within 24-48 hours.')
        setFormData({
          name: '',
          email: '',
          companyName: '',
          websiteUrl: '',
          password: '',
          confirmPassword: '',
          website: '',
        })
      } else {
        setStatus('error')
        setMessage(data.error || 'Something went wrong. Please try again.')
      }
    } catch {
      setStatus('error')
      setMessage('Network error. Please try again.')
    }
  }

  const benefits = [
    {
      icon: Percent,
      title: '20% Commission',
      description: 'Earn 20% on every sale you refer. Lifetime customers = lifetime earnings.',
    },
    {
      icon: Clock,
      title: '30-Day Cookie',
      description: 'Your referrals are tracked for 30 days after clicking your link.',
    },
    {
      icon: BarChart3,
      title: 'Real-time Dashboard',
      description: 'Track clicks, conversions, and earnings in your affiliate portal.',
    },
    {
      icon: DollarSign,
      title: 'Monthly Payouts',
      description: 'Get paid via Stripe on the 1st of each month. $50 minimum.',
    },
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-zinc-800">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold">
            SuperUtils
          </Link>
          <Link
            href="https://licensehub-admin.pages.dev/affiliate/login"
            className="text-sm text-zinc-400 hover:text-white transition-colors"
          >
            Already an affiliate? Log in
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm mb-6">
            <Users className="w-4 h-4" />
            Affiliate Program
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Earn 20% on Every Sale
          </h1>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            Join the SuperUtils affiliate program and earn commissions by sharing our
            suite of 10 powerful Mac utilities with your audience.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-12 border-t border-zinc-800">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800">
                <benefit.icon className="w-10 h-10 text-emerald-400 mb-4" />
                <h3 className="font-semibold text-lg mb-2">{benefit.title}</h3>
                <p className="text-sm text-zinc-400">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-16 border-t border-zinc-800">
        <div className="max-w-xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold mb-3">Apply to Join</h2>
            <p className="text-zinc-400">
              Fill out the form below and we'll review your application within 24-48 hours.
            </p>
          </div>

          {status === 'success' ? (
            <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-emerald-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Application Submitted!</h3>
              <p className="text-zinc-400">{message}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Honeypot field - hidden from users, bots will fill it */}
              <input
                type="text"
                name="website"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                className="absolute -left-[9999px] opacity-0"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div>
                <label className="block text-sm font-medium mb-2">Full Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-colors"
                  placeholder="John Doe"
                  maxLength={100}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl bg-zinc-900 border outline-none transition-colors ${
                    formData.email && !EMAIL_REGEX.test(formData.email)
                      ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                      : 'border-zinc-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500'
                  }`}
                  placeholder="john@example.com"
                  maxLength={255}
                />
                {formData.email && !EMAIL_REGEX.test(formData.email) && (
                  <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    Please enter a valid email address
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Company / Brand Name</label>
                <input
                  type="text"
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-colors"
                  placeholder="Acme Inc (optional)"
                  maxLength={100}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Website / Social Profile</label>
                <input
                  type="url"
                  value={formData.websiteUrl}
                  onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-colors"
                  placeholder="https://yoursite.com (optional)"
                  maxLength={500}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Password *</label>
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  onFocus={() => setShowPasswordChecks(true)}
                  className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-colors"
                  placeholder="Create a strong password"
                  maxLength={128}
                />

                {/* Password Strength Indicator */}
                {formData.password && (
                  <div className="mt-3 space-y-3">
                    {/* Strength Bar */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-zinc-400">Password strength:</span>
                        <span className={`font-medium ${
                          passwordStrength.score >= 4 ? 'text-emerald-400' :
                          passwordStrength.score >= 3 ? 'text-yellow-400' : 'text-red-400'
                        }`}>
                          {passwordStrength.label}
                        </span>
                      </div>
                      <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${passwordStrength.color}`}
                          style={{ width: `${(passwordStrength.score / 5) * 100}%` }}
                        />
                      </div>
                    </div>

                    {/* Requirements Checklist */}
                    {showPasswordChecks && (
                      <div className="p-3 rounded-lg bg-zinc-900/50 border border-zinc-800 space-y-2">
                        {passwordStrength.checks.map((check, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm">
                            {check.passed ? (
                              <Check className="w-4 h-4 text-emerald-400" />
                            ) : (
                              <X className="w-4 h-4 text-zinc-600" />
                            )}
                            <span className={check.passed ? 'text-zinc-300' : 'text-zinc-500'}>
                              {check.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Confirm Password *</label>
                <input
                  type="password"
                  required
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl bg-zinc-900 border outline-none transition-colors ${
                    formData.confirmPassword && formData.password !== formData.confirmPassword
                      ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                      : 'border-zinc-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500'
                  }`}
                  placeholder="Confirm your password"
                  maxLength={128}
                />
                {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                  <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    Passwords do not match
                  </p>
                )}
                {formData.confirmPassword && formData.password === formData.confirmPassword && formData.password && (
                  <p className="text-emerald-400 text-sm mt-1 flex items-center gap-1">
                    <Check className="w-4 h-4" />
                    Passwords match
                  </p>
                )}
              </div>

              {status === 'error' && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>{message}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading' || passwordStrength.score < 3 || formData.password !== formData.confirmPassword}
                className="w-full py-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Apply Now
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>

              <p className="text-xs text-zinc-500 text-center">
                By applying, you agree to our affiliate terms and conditions.
              </p>
            </form>
          )}
        </div>
      </section>

      {/* How it Works */}
      <section className="py-16 border-t border-zinc-800">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'Apply & Get Approved',
                description: 'Submit your application. We review within 24-48 hours.',
              },
              {
                step: '2',
                title: 'Share Your Link',
                description: 'Get your unique referral link and share it with your audience.',
              },
              {
                step: '3',
                title: 'Earn Commissions',
                description: 'Earn 20% on every sale. Track everything in your dashboard.',
              },
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-xl flex items-center justify-center mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-zinc-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-zinc-800">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm text-zinc-500">
          <p>&copy; {new Date().getFullYear()} SuperUtils by Kitakod Ventures. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
