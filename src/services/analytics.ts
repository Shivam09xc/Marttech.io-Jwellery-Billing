/**
 * Privacy-conscious analytics integration.
 * Activates only when VITE_GA_MEASUREMENT_ID or VITE_PLAUSIBLE_DOMAIN is explicitly configured
 * AND the visitor has granted 'all' cookie consent.
 */

const CONSENT_STORAGE_KEY = 'marttech_cookie_consent_v1'
const GA_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined)?.trim() || ''
const PLAUSIBLE_DOMAIN =
  (import.meta.env.VITE_PLAUSIBLE_DOMAIN as string | undefined)?.trim() || ''

export type CookieConsentChoice = 'essential' | 'all'

let initialized = false

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    plausible?: (eventName: string, options?: { props?: Record<string, string> }) => void
  }
}

export function getStoredConsent(): CookieConsentChoice | null {
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY)
    if (val === 'essential' || val === 'all') return val
    return null
  } catch {
    return null
  }
}

export function setStoredConsent(choice: CookieConsentChoice): void {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice)
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

export function initAnalytics(): void {
  if (initialized || typeof window === 'undefined') return
  if (getStoredConsent() !== 'all') return
  initialized = true

  if (GA_ID) {
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`
    document.head.appendChild(script)

    window.dataLayer = window.dataLayer || []
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args)
    }
    window.gtag('js', new Date())
    window.gtag('config', GA_ID, { anonymize_ip: true })
  }

  if (PLAUSIBLE_DOMAIN) {
    const script = document.createElement('script')
    script.defer = true
    script.dataset.domain = PLAUSIBLE_DOMAIN
    script.src = 'https://plausible.io/js/script.js'
    document.head.appendChild(script)
  }
}

export function trackPageView(path: string): void {
  if (getStoredConsent() !== 'all') return
  if (GA_ID && typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', { page_path: path })
  }
}

export function trackAnalyticsEvent(
  eventName: string,
  props?: Record<string, string>,
): void {
  if (getStoredConsent() !== 'all') return
  if (GA_ID && typeof window.gtag === 'function') {
    window.gtag('event', eventName, props)
  }
  if (PLAUSIBLE_DOMAIN && typeof window.plausible === 'function') {
    window.plausible(eventName, props ? { props } : undefined)
  }
}
