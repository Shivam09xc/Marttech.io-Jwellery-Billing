import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react'
import { CONTACT_CONFIG } from '@/config/contact'
import { MOTION } from '@/styles/tokens'
import { submitContactInquiry } from '@/services/api'
import { trackAnalyticsEvent } from '@/services/analytics'
import { Button } from '@/components/ui/Button'
import { PageHero } from '@/components/ui/PageHero'
import { Container, Section } from '@/components/ui/Section'

const SUBJECT_OPTIONS = [
  'General Inquiry',
  'Product Inquiry',
  'Technical Support',
  'Business Partnership',
  'Other',
] as const

interface ContactFormState {
  name: string
  email: string
  phone: string
  topic: string
  message: string
  website: string // Honeypot field
}

const INITIAL_FORM: ContactFormState = {
  name: '',
  email: '',
  phone: '',
  topic: SUBJECT_OPTIONS[0],
  message: '',
  website: '',
}

export function ContactPage() {
  const [searchParams] = useSearchParams()
  const initialSubject =
    searchParams.get('topic') === 'custom'
      ? 'Product Inquiry'
      : SUBJECT_OPTIONS[0]

  const [form, setForm] = useState<ContactFormState>(() => ({
    ...INITIAL_FORM,
    topic: initialSubject,
  }))
  const [submitting, setSubmitting] = useState(false)
  const [submittedId, setSubmittedId] = useState<string | null>(null)
  const [emailDispatched, setEmailDispatched] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [apiUnavailable, setApiUnavailable] = useState(false)
  const formLoadedAtRef = useRef<number>(0)
  const inFlightRef = useRef(false)

  useEffect(() => {
    formLoadedAtRef.current = Date.now()
  }, [])

  const updateField = <K extends keyof ContactFormState>(
    key: K,
    value: ContactFormState[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev }
        delete next[key]
        return next
      })
    }
  }

  const validateClient = () => {
    const errors: Record<string, string> = {}
    if (form.name.trim().length < 2) {
      errors.name = 'Please enter your full name (at least 2 characters).'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address.'
    }
    if (!SUBJECT_OPTIONS.includes(form.topic as (typeof SUBJECT_OPTIONS)[number])) {
      errors.topic = 'Please select a subject.'
    }
    if (form.message.trim().length < 10) {
      errors.message = 'Please enter a message of at least 10 characters.'
    }
    return errors
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    // Prevent accidental duplicate submissions (double-click / Enter key spam)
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

    try {
      const [result] = await Promise.all([
        submitContactInquiry({
          name: form.name.trim(),
          businessName: '',
          email: form.email.trim(),
          phone: form.phone.trim(),
          topic: form.topic,
          message: form.message.trim(),
          website: form.website,
          formLoadedAt: formLoadedAtRef.current,
        }),
        new Promise((resolve) => window.setTimeout(resolve, 700)),
      ])

      if (result.ok) {
        setSubmittedId(result.id ?? 'received')
        setEmailDispatched(Boolean(result.emailDispatched))
        trackAnalyticsEvent('contact_inquiry_submitted', { topic: form.topic })
        return
      }

      if (result.networkUnavailable) {
        setApiUnavailable(true)
      }
      setFieldErrors(
        result.errors ?? {
          _form: 'We could not send your inquiry right now. Please try again.',
        },
      )
    } finally {
      inFlightRef.current = false
      setSubmitting(false)
    }
  }

  const mailtoSubject = encodeURIComponent(
    `[${CONTACT_CONFIG.businessName}] ${form.topic} — ${form.name}`,
  )
  const mailtoBody = encodeURIComponent(
    `Full Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone || 'Not provided'}\nSubject: ${form.topic}\n\n${form.message}`,
  )

  const inputBaseClass =
    'mt-2 w-full rounded-sm border bg-bg-secondary/90 px-4 py-3 text-sm text-text-primary placeholder:text-text-muted transition-colors focus:outline-none'

  const inputBorderClass = (hasError?: string) =>
    hasError
      ? 'border-amber-400/70 focus:border-amber-300'
      : 'border-border-subtle focus:border-gold-primary'

  return (
    <>
      <PageHero
        badge="Contact & Support"
        title={
          <>
            Connect with{' '}
            <span className="text-gold-foil italic">
              {CONTACT_CONFIG.businessName}.
            </span>
          </>
        }
        description="Reach out for product licensing, technical support, custom software inquiries, or business partnerships."
      />

      <Section surface="secondary" bordered>
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Contact Form */}
            <div className="glass-panel relative overflow-hidden rounded-sm p-6 sm:p-9 lg:col-span-7">
              <AnimatePresence>
                {submitting && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, ease: MOTION.easeEditorial }}
                    role="status"
                    aria-live="polite"
                    className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#0A0A0A]/88 p-8 text-center backdrop-blur-md"
                  >
                    <div className="relative flex h-20 w-20 items-center justify-center">
                      <motion.span
                        animate={{ scale: [1, 1.35, 1], opacity: [0.45, 0.08, 0.45] }}
                        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute inset-0 rounded-full border border-gold-primary"
                      />
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
                        className="absolute inset-1.5 rounded-full border border-transparent border-t-gold-light border-r-gold-primary/50"
                      />
                      <motion.div
                        animate={{ y: [2, -3, 2], x: [-1, 2, -1] }}
                        transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
                        className="flex h-12 w-12 items-center justify-center rounded-full border border-border-gold/60 bg-bg-secondary text-gold-light"
                      >
                        <Send className="h-5 w-5" aria-hidden="true" />
                      </motion.div>
                    </div>

                    <p className="mt-6 font-display text-2xl font-semibold text-text-primary">
                      Sending Your Inquiry
                    </p>
                    <p className="mt-1.5 text-sm text-text-secondary">
                      Delivering your message securely to {CONTACT_CONFIG.businessName}...
                    </p>

                    <div className="mt-6 h-1 w-48 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        initial={{ x: '-100%' }}
                        animate={{ x: '100%' }}
                        transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
                        className="h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-gold-light to-transparent"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="border-b border-border-subtle pb-5">
                <h2 className="font-display text-3xl font-semibold text-text-primary">
                  Send an Inquiry
                </h2>
                <p className="mt-1.5 text-sm text-text-secondary">
                  Fields marked with <span className="text-gold-primary">*</span>{' '}
                  are required.
                </p>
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
                        Inquiry Received
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                        Thank you, {form.name}. Your message has been recorded
                        with reference{' '}
                        <span className="font-mono-tech text-gold-light">
                          {submittedId.slice(0, 8)}
                        </span>
                        {emailDispatched
                          ? ', and a confirmation email has been sent to your address.'
                          : '. Our team will review it shortly.'}
                      </p>
                      <div className="mt-6 flex flex-wrap gap-3">
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => {
                            setForm({ ...INITIAL_FORM, topic: initialSubject })
                            setSubmittedId(null)
                            setEmailDispatched(false)
                            formLoadedAtRef.current = Date.now()
                          }}
                        >
                          Send Another Inquiry
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                  {/* Honeypot field for automated spam bots */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={(e) => updateField('website', e.target.value)}
                    />
                  </div>

                  {fieldErrors._form && (
                    <div
                      role="alert"
                      className="flex flex-col gap-3 rounded-sm border border-border-gold/40 bg-bg-secondary p-4 text-sm text-text-secondary"
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-gold-primary"
                          aria-hidden="true"
                        />
                        <span>{fieldErrors._form}</span>
                      </div>
                      {apiUnavailable && (
                        <div>
                          <Button
                            href={`mailto:${CONTACT_CONFIG.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                            variant="secondary"
                            size="sm"
                          >
                            Send Directly via Email App
                          </Button>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-text-secondary"
                      >
                        Full Name <span className="text-gold-primary">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        autoComplete="name"
                        aria-invalid={Boolean(fieldErrors.name)}
                        aria-describedby={
                          fieldErrors.name ? 'contact-name-error' : undefined
                        }
                        value={form.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        placeholder="Your full name"
                        className={`${inputBaseClass} ${inputBorderClass(fieldErrors.name)}`}
                      />
                      {fieldErrors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 text-xs text-gold-light"
                        >
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-text-secondary"
                      >
                        Email Address <span className="text-gold-primary">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        autoComplete="email"
                        aria-invalid={Boolean(fieldErrors.email)}
                        aria-describedby={
                          fieldErrors.email ? 'contact-email-error' : undefined
                        }
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="you@company.com"
                        className={`${inputBaseClass} ${inputBorderClass(fieldErrors.email)}`}
                      />
                      {fieldErrors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 text-xs text-gold-light"
                        >
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-text-secondary"
                      >
                        Phone Number{' '}
                        <span className="text-text-muted">(Optional)</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="+91 98765 43210"
                        className={`${inputBaseClass} ${inputBorderClass()}`}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-text-secondary"
                      >
                        Subject <span className="text-gold-primary">*</span>
                      </label>
                      <select
                        id="contact-subject"
                        required
                        aria-invalid={Boolean(fieldErrors.topic)}
                        value={form.topic}
                        onChange={(e) => updateField('topic', e.target.value)}
                        className={`${inputBaseClass} ${inputBorderClass(fieldErrors.topic)}`}
                      >
                        {SUBJECT_OPTIONS.map((subject) => (
                          <option key={subject} value={subject}>
                            {subject}
                          </option>
                        ))}
                      </select>
                      {fieldErrors.topic && (
                        <p className="mt-1.5 text-xs text-gold-light">
                          {fieldErrors.topic}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="contact-message"
                        className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-text-secondary"
                      >
                        Message <span className="text-gold-primary">*</span>
                      </label>
                      <span className="font-mono-tech text-[10px] text-text-muted">
                        {form.message.length} / 2000
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      maxLength={2000}
                      aria-invalid={Boolean(fieldErrors.message)}
                      aria-describedby={
                        fieldErrors.message ? 'contact-message-error' : undefined
                      }
                      value={form.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      placeholder="Describe your inquiry, software requirements, or support question..."
                      className={`${inputBaseClass} ${inputBorderClass(fieldErrors.message)}`}
                    />
                    {fieldErrors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 text-xs text-gold-light"
                      >
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-1">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      disabled={submitting}
                      leftIcon={
                        submitting ? (
                          <Loader2
                            className="h-4 w-4 animate-spin"
                            aria-hidden="true"
                          />
                        ) : (
                          <Send className="h-4 w-4" aria-hidden="true" />
                        )
                      }
                      className="w-full sm:w-auto"
                    >
                      {submitting ? 'Sending Inquiry...' : 'Submit Inquiry'}
                    </Button>
                  </div>
                </form>
              )}
            </div>

            {/* Direct Channels & Support Info */}
            <div id="support" className="flex flex-col gap-6 lg:col-span-5">
              <div className="glass-panel rounded-sm p-7">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-gold-primary" aria-hidden="true" />
                  <h2 className="font-display text-2xl font-semibold text-text-primary">
                    Business Email
                  </h2>
                </div>
                <p className="mt-2 text-sm text-text-secondary">
                  For commercial licensing, quotes, and technical documentation:
                </p>
                <a
                  href={`mailto:${CONTACT_CONFIG.email}`}
                  className="mt-3 inline-block font-mono-tech text-sm text-gold-light hover:underline"
                >
                  {CONTACT_CONFIG.email}
                </a>
              </div>

              <div className="glass-panel rounded-sm p-7">
                <div className="flex items-center gap-3">
                  <MessageCircle
                    className="h-4 w-4 text-gold-primary"
                    aria-hidden="true"
                  />
                  <h2 className="font-display text-2xl font-semibold text-text-primary">
                    WhatsApp Contact
                  </h2>
                </div>
                <p className="mt-2 text-sm text-text-secondary">
                  Quick sales and workstation setup queries via WhatsApp:
                </p>
                <p className="mt-3 font-mono-tech text-sm text-text-primary">
                  {CONTACT_CONFIG.whatsappNumberDisplay}
                </p>
                {CONTACT_CONFIG.whatsappWaMeDigits && (
                  <div className="mt-4">
                    <Button
                      href={`https://wa.me/${CONTACT_CONFIG.whatsappWaMeDigits}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                      size="sm"
                    >
                      Message on WhatsApp
                    </Button>
                  </div>
                )}
              </div>

              <div className="glass-panel rounded-sm p-7">
                <div className="flex items-center gap-3">
                  <Clock className="h-4 w-4 text-gold-primary" aria-hidden="true" />
                  <h2 className="font-display text-2xl font-semibold text-text-primary">
                    Support Information
                  </h2>
                </div>
                <p className="mt-2 font-mono-tech text-xs text-gold-light">
                  {CONTACT_CONFIG.supportHours}
                </p>
                <p className="mt-2 text-sm text-text-secondary">
                  {CONTACT_CONFIG.responseExpectation}
                </p>
                <ul className="mt-4 space-y-2 border-t border-border-subtle pt-4 text-xs text-text-secondary">
                  {CONTACT_CONFIG.supportScope.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="h-1 w-1 rounded-full bg-gold-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
