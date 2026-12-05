/**
 * Privacy-conscious analytics integration.
 * Activates only when VITE_GA_MEASUREMENT_ID or VITE_PLAUSIBLE_DOMAIN is explicitly configured.
 */

const GA_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined)?.trim() || ''
const PLAUSIBLE_DOMAIN =
  (import.meta.env.VITE_PLAUSIBLE_DOMAIN as string | undefined)?.trim() || ''

let initialized = false

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    plausible?: (eventName: string, options?: { props?: Record<string, string> }) => void
  }
}

export function initAnalytics(): void {
  if (initialized || typeof window === 'undefined') return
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
  if (GA_ID && typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', { page_path: path })
  }
}

export function trackAnalyticsEvent(
  eventName: string,
  props?: Record<string, string>,
): void {
  if (GA_ID && typeof window.gtag === 'function') {
    window.gtag('event', eventName, props)
  }
  if (PLAUSIBLE_DOMAIN && typeof window.plausible === 'function') {
    window.plausible(eventName, props ? { props } : undefined)
  }
}
