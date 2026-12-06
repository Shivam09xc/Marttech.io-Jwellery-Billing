import { useEffect, useRef, useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  KeyRound,
  Laptop,
  Loader2,
  Mail,
  Monitor,
  Send,
  ShieldCheck,
  Terminal,
} from 'lucide-react'
import { useScrollReveal } from '@/lib/useScrollReveal'
import { CONTACT_CONFIG } from '@/config/contact'
import { submitContactInquiry } from '@/services/api'
import { trackAnalyticsEvent } from '@/services/analytics'
import { BRAND, MOTION } from '@/styles/tokens'
import { Button } from '@/components/ui/Button'
import { PageHero } from '@/components/ui/PageHero'
import { Container, Section } from '@/components/ui/Section'
import { Tilt3DCard } from '@/components/ui/Tilt3DCard'

const DEMO_HIGHLIGHTS = [
  {
    icon: Clock,
    tag: '24 Hours Full Access',
    title: 'Complete 1-Day Trial',
    description:
      'Test every module—Smart Jewellery Billing, Gold & Silver Rate Management, Item Stock, Customer Ledgers, and GST Invoice printing—for 1 full day.',
  },
  {
    icon: Laptop,
    tag: 'Local Workstation',
    title: 'Runs on Your Own PC',
    description:
      'Install natively on Windows or Linux with a local SQLite database. Experience real counter speed without browser lag or cloud dependency.',
  },
  {
    icon: ShieldCheck,
    tag: 'Zero Obligation',
    title: 'Seamless Upgrade Path',
    description:
      'If you upgrade to Single Counter (₹3,999) or Showroom Standard (₹6,999), your local test setup and configuration stay ready.',
  },
] as const

const DEMO_STEPS = [
  {
    step: '01',
    title: 'Request Your 1-Day Demo Key',
    detail: 'Submit your showroom name, contact details, and preferred OS below.',
  },
  {
    step: '02',
    title: 'Guided Workstation Setup',
    detail: 'MartTech provides your verified Windows or Linux setup package directly.',
  },
  {
    step: '03',
    title: 'Activate & Test for 24 Hours',
    detail: 'Enter your 1-day trial key in the License Checker and start billing.',
  },
] as const

type PlatformChoice = 'Windows' | 'Linux'

export function DemoPage() {
  const highlightsRef = useRef<HTMLDivElement>(null)
  useScrollReveal(highlightsRef, { stagger: 0.08 })

  const [platform, setPlatform] = useState<PlatformChoice>('Windows')
  const [name, setName] = useState('')
  const [businessName, setBusinessName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [website, setWebsite] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submittedId, setSubmittedId] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [apiUnavailable, setApiUnavailable] = useState(false)

  const formLoadedAtRef = useRef<number>(0)
  const inFlightRef = useRef(false)

  useEffect(() => {
    formLoadedAtRef.current = Date.now()
  }, [])

  const validateClient = () => {
    const errors: Record<string, string> = {}
    if (name.trim().length < 2) {
      errors.name = 'Please enter your full name (at least 2 characters).'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      errors.email = 'Please enter a valid email address.'
    }
    if (phone.trim().length < 7) {
      errors.phone = 'Please enter a valid phone or WhatsApp number.'
    }
    return errors
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (inFlightRef.current || submitting) return

    const clientErrors = validateClient()
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors)
      return
    }

    inFlightRef.current = true
    setSubmitting(true)
    setFieldErrors({})
    setApiUnavailable(false)

    const compiledMessage = [
      `1-Day Demo Request (${platform})`,
      `Showroom: ${businessName.trim() || 'Not specified'}`,
      notes.trim() ? `Notes: ${notes.trim()}` : 'Notes: Requesting 24-hour full-feature demo license.',
    ].join(' | ')

    try {
      const result = await submitContactInquiry({
        name: name.trim(),
        businessName: businessName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        topic: 'Product Inquiry',
        message: compiledMessage,
        website,
        formLoadedAt: formLoadedAtRef.current,
      })

      if (!result.ok) {
        if (result.networkUnavailable) {
          setApiUnavailable(true)
        }
        setFieldErrors(
          result.errors ?? { _form: 'Unable to submit demo request.' },
        )
        return
      }

      setSubmittedId(result.id ?? 'DEMO-1D')
      trackAnalyticsEvent('demo_request', { platform })
    } finally {
      inFlightRef.current = false
      setSubmitting(false)
    }
  }

  const inputBorderClass = (hasError?: string) =>
    hasError
      ? 'border-amber-400/70 focus:border-amber-300'
      : 'border-border-subtle focus:border-gold-primary'

  return (
    <>
      <PageHero
        badge={
          <>
            <Clock className="h-3 w-3 text-gold-primary" aria-hidden="true" />
            <span>1-Day Full Access Demo</span>
            <span className="text-gold-primary/60">&bull;</span>
            <span>Windows &amp; Linux</span>
          </>
        }
        title={
          <>
            Experience Full Showroom Power for{' '}
            <span className="text-gold-foil italic">1 Full Day.</span>
          </>
        }
        description={`Test ${BRAND.name} on your own showroom workstation for 24 hours—complete with Smart Jewellery Billing, daily 24K/22K/18K metal rates, GST invoicing, and local SQLite speed.`}
      />

      {/* Highlights */}
      <Section surface="secondary" bordered>
        <Container>
          <div
            ref={highlightsRef}
            className="grid grid-cols-1 gap-6 lg:grid-cols-3"
          >
            {DEMO_HIGHLIGHTS.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} data-reveal className="h-full">
                  <Tilt3DCard intensity={4} className="h-full">
                    <div className="glass-panel flex h-full flex-col justify-between rounded-sm p-7">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border-gold/40 bg-bg-secondary text-gold-light">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-gold-primary">
                            {item.tag}
                          </span>
                        </div>
                        <h2 className="mt-5 font-display text-2xl font-semibold text-text-primary">
                          {item.title}
                        </h2>
                        <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Tilt3DCard>
                </div>
              )
            })}
          </div>
        </Container>
      </Section>

      {/* 1-Day Demo Request Form + How It Works */}
      <Section bordered>
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="glass-panel-gold rounded-sm p-6 sm:p-9 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-5">
                <div>
                  <h2 className="font-display text-3xl font-semibold text-text-primary">
                    Request Your 1-Day Demo
                  </h2>
                  <p className="mt-1.5 text-sm text-text-secondary">
                    Receive a 24-hour Ed25519 demo license key for your showroom PC.
                  </p>
                </div>
                <span className="rounded-sm border border-border-gold/50 bg-gold-primary/10 px-3 py-1 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-gold-light">
                  24h Trial
                </span>
              </div>

              {submittedId ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-8 rounded-sm border border-border-gold/50 bg-bg-secondary/80 p-6 sm:p-7"
                >
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-gold-primary"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-text-primary">
                        1-Day Demo Request Received
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                        Thank you, {name}. Your 24-hour{' '}
                        <span className="text-text-primary">{platform}</span>{' '}
                        demo request is logged under reference{' '}
                        <span className="font-mono-tech text-gold-light">
                          {submittedId.slice(0, 8)}
                        </span>
                        . Our team will send your 1-day trial key shortly.
                      </p>
                      <div className="mt-6 flex flex-wrap gap-3">
                        <Button
                          to="/contact"
                          variant="primary"
                          size="sm"
                          leftIcon={<Mail className="h-4 w-4" aria-hidden="true" />}
                        >
                          Contact Support
                        </Button>
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => {
                            setSubmittedId(null)
                            setName('')
                            setBusinessName('')
                            setEmail('')
                            setPhone('')
                            setNotes('')
                            formLoadedAtRef.current = Date.now()
                          }}
                        >
                          Submit Another Request
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  {/* Honeypot field */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="demo-website">Website</label>
                    <input
                      id="demo-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  {/* Platform selector with Framer Motion layoutId */}
                  <div>
                    <span className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-text-secondary">
                      Target Workstation OS *
                    </span>
                    <div className="mt-2 grid grid-cols-2 gap-3 rounded-sm border border-border-subtle bg-bg-secondary p-1.5">
                      {(['Windows', 'Linux'] as const).map((os) => {
                        const active = platform === os
                        const Icon = os === 'Windows' ? Monitor : Terminal
                        return (
                          <button
                            key={os}
                            type="button"
                            onClick={() => setPlatform(os)}
                            className={`relative flex items-center justify-center gap-2 rounded-sm py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                              active
                                ? 'text-[#080808]'
                                : 'text-text-secondary hover:text-text-primary'
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="demo-os-pill"
                                transition={{
                                  duration: MOTION.durationBase,
                                  ease: MOTION.easeEditorial,
                                }}
                                className="absolute inset-0 rounded-sm bg-gold-primary"
                              />
                            )}
                            <Icon className="relative z-10 h-4 w-4" aria-hidden="true" />
                            <span className="relative z-10">{os}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="demo-name"
                        className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-text-secondary"
                      >
                        Full Name *
                      </label>
                      <input
                        id="demo-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value)
                          if (fieldErrors.name) {
                            setFieldErrors((prev) => ({ ...prev, name: '' }))
                          }
                        }}
                        placeholder="e.g. Rajesh Verma"
                        className={`mt-2 w-full rounded-sm border bg-bg-secondary px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none ${inputBorderClass(fieldErrors.name)}`}
                      />
                      {fieldErrors.name && (
                        <p className="mt-1.5 text-xs text-amber-300">
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="demo-business"
                        className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-text-secondary"
                      >
                        Showroom / Business Name
                      </label>
                      <input
                        id="demo-business"
                        type="text"
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="e.g. Shree Jewellers"
                        className="mt-2 w-full rounded-sm border border-border-subtle bg-bg-secondary px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:border-gold-primary focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="demo-email"
                        className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-text-secondary"
                      >
                        Email Address *
                      </label>
                      <input
                        id="demo-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value)
                          if (fieldErrors.email) {
                            setFieldErrors((prev) => ({ ...prev, email: '' }))
                          }
                        }}
                        placeholder="owner@showroom.com"
                        className={`mt-2 w-full rounded-sm border bg-bg-secondary px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none ${inputBorderClass(fieldErrors.email)}`}
                      />
                      {fieldErrors.email && (
                        <p className="mt-1.5 text-xs text-amber-300">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="demo-phone"
                        className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-text-secondary"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="demo-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value)
                          if (fieldErrors.phone) {
                            setFieldErrors((prev) => ({ ...prev, phone: '' }))
                          }
                        }}
                        placeholder="+91 98765 43210"
                        className={`mt-2 w-full rounded-sm border bg-bg-secondary px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none ${inputBorderClass(fieldErrors.phone)}`}
                      />
                      {fieldErrors.phone && (
                        <p className="mt-1.5 text-xs text-amber-300">
                          {fieldErrors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="demo-notes"
                      className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-text-secondary"
                    >
                      Optional Notes (Counters / Timing)
                    </label>
                    <textarea
                      id="demo-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Let us know if you would like a quick guided walkthrough or have multiple counters."
                      className="mt-2 w-full rounded-sm border border-border-subtle bg-bg-secondary px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:border-gold-primary focus:outline-none"
                    />
                  </div>

                  {fieldErrors._form && (
                    <div className="flex items-start gap-2.5 rounded-sm border border-amber-400/50 bg-amber-950/30 px-4 py-3 text-xs text-amber-200">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <div>
                        <p>{fieldErrors._form}</p>
                        {apiUnavailable && (
                          <p className="mt-1 text-text-secondary">
                            You can also request your 1-day demo directly at{' '}
                            <a
                              href={`mailto:${CONTACT_CONFIG.email}?subject=1-Day%20Demo%20Request%20(${platform})`}
                              className="text-gold-light underline"
                            >
                              {CONTACT_CONFIG.email}
                            </a>
                            .
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={submitting}
                    leftIcon={
                      submitting ? (
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      ) : (
                        <Send className="h-4 w-4" aria-hidden="true" />
                      )
                    }
                    className="w-full"
                  >
                    {submitting ? 'Submitting Demo Request...' : 'Request 1-Day Demo Key'}
                  </Button>
                </form>
              )}
            </div>

            {/* Right Column: How 1-Day Demo Works + Quick Links */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="glass-panel rounded-sm p-7">
                <div className="flex items-center gap-2.5 border-b border-border-subtle pb-4">
                  <KeyRound className="h-4 w-4 text-gold-primary" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-semibold text-text-primary">
                    How the 1-Day Demo Works
                  </h3>
                </div>

                <div className="mt-6 space-y-5">
                  {DEMO_STEPS.map((item) => (
                    <div key={item.step} className="flex gap-4">
                      <span className="font-mono-tech text-xs font-medium text-gold-light">
                        {item.step}
                      </span>
                      <div>
                        <h4 className="font-medium text-text-primary">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-panel rounded-sm p-7">
                <h3 className="font-display text-2xl font-semibold text-text-primary">
                  Demo License Terms
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-text-secondary">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold-primary" />
                    <span>Valid for 24 hours (1 full day) from activation.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold-primary" />
                    <span>Includes full billing, metal rates, inventory, and GST invoice printing.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold-primary" />
                    <span>Upgrade anytime to Single Counter (₹3,999) or Showroom Standard (₹6,999).</span>
                  </li>
                </ul>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-border-subtle pt-5">
                  <Button
                    to="/pricing"
                    variant="secondary"
                    size="sm"
                  >
                    View Pricing
                  </Button>
                  <Button
                    href={`mailto:${CONTACT_CONFIG.email}?subject=1-Day%20Demo%20Inquiry`}
                    variant="ghost"
                    size="sm"
                    leftIcon={<Mail className="h-3.5 w-3.5" aria-hidden="true" />}
                  >
                    Email Support
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
