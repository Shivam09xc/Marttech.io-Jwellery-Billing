import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Cookie, ShieldCheck } from 'lucide-react'
import { MOTION } from '@/styles/tokens'
import {
  getStoredConsent,
  initAnalytics,
  setStoredConsent,
  type CookieConsentChoice,
} from '@/services/analytics'
import { Button } from '@/components/ui/Button'

export const OPEN_COOKIE_CONSENT_EVENT = 'marttech:open-cookie-consent'

export function CookieConsent() {
  const [visible, setVisible] = useState(
    () => typeof window !== 'undefined' && getStoredConsent() === null,
  )

  useEffect(() => {
    const onOpen = () => setVisible(true)
    window.addEventListener(OPEN_COOKIE_CONSENT_EVENT, onOpen)
    return () => window.removeEventListener(OPEN_COOKIE_CONSENT_EVENT, onOpen)
  }, [])

  const handleChoice = (choice: CookieConsentChoice) => {
    setStoredConsent(choice)
    setVisible(false)
    if (choice === 'all') {
      initAnalytics()
    }
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          role="dialog"
          aria-label="Cookie Consent"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: MOTION.durationBase, ease: MOTION.easeEditorial }}
          className="fixed right-4 bottom-4 left-4 z-50 mx-auto max-w-2xl sm:right-6 sm:bottom-6 sm:left-auto"
        >
          <div className="glass-panel-gold rounded-sm p-5 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.95)] sm:p-6">
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-border-gold/50 bg-bg-secondary text-gold-light">
                <Cookie className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-xl font-semibold text-text-primary">
                    Cookie Preferences
                  </h2>
                  <ShieldCheck
                    className="h-3.5 w-3.5 text-gold-primary"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-text-secondary sm:text-sm">
                  We use essential storage to keep this site reliable and
                  optional analytics only if you allow it. Read our{' '}
                  <Link
                    to="/privacy-policy"
                    className="text-gold-light underline underline-offset-2 hover:text-gold-primary"
                  >
                    Privacy Policy
                  </Link>{' '}
                  and{' '}
                  <Link
                    to="/terms"
                    className="text-gold-light underline underline-offset-2 hover:text-gold-primary"
                  >
                    Terms &amp; Conditions
                  </Link>
                  .
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleChoice('all')}
                  >
                    Accept All
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleChoice('essential')}
                  >
                    Essential Only
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
