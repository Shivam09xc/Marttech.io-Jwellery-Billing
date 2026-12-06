import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { FOOTER_COLUMNS } from '@/config/navigation'
import { BRAND } from '@/styles/tokens'
import { OPEN_COOKIE_CONSENT_EVENT } from '@/components/legal/CookieConsent'
import { BrandMark } from '@/components/ui/BrandMark'
import { Container } from '@/components/ui/Section'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border-subtle bg-bg-secondary/68 backdrop-blur-sm">
      <div className="hairline-gold" aria-hidden="true" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-56 w-[640px] -translate-x-1/2 rounded-full opacity-15 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,55,0.45) 0%, transparent 70%)',
        }}
      />

      <Container className="relative z-10 py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col gap-5 lg:col-span-5">
            <BrandMark showDeveloper />
            <p className="max-w-sm text-sm leading-relaxed text-text-secondary">
              {BRAND.product}. Engineered by {BRAND.developer} for modern
              jewellery showrooms requiring accurate billing, inventory
              control, and dependable offline-first desktop performance.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-text-muted">
              <span className="rounded-sm border border-border-subtle bg-bg-card px-2.5 py-1 text-text-secondary">
                Windows
              </span>
              <span className="rounded-sm border border-border-subtle bg-bg-card px-2.5 py-1 text-text-secondary">
                Linux
              </span>
              <span className="rounded-sm border border-border-gold/40 bg-gold-primary/10 px-2.5 py-1 text-gold-light">
                {BRAND.version}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading} className="flex flex-col gap-4">
                <h3 className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.2em] text-gold-primary">
                  {column.heading}
                </h3>
                <ul className="flex flex-col gap-3">
                  {column.links.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="group inline-flex items-center gap-1 text-sm text-text-secondary transition-colors duration-200 hover:text-gold-light"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight
                          className="h-3 w-3 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border-subtle pt-8 text-xs text-text-muted md:flex-row md:items-center">
          <p>
            &copy; {CURRENT_YEAR} {BRAND.developer}. All rights reserved.{' '}
            <span className="text-text-secondary">{BRAND.name}</span> is a
            commercial desktop product.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              to="/privacy-policy"
              className="text-text-secondary transition-colors hover:text-gold-light"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="text-text-secondary transition-colors hover:text-gold-light"
            >
              Terms &amp; Conditions
            </Link>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_CONSENT_EVENT))}
              className="cursor-pointer text-text-secondary transition-colors hover:text-gold-light"
            >
              Cookie Settings
            </button>
            <a
              href={`mailto:${BRAND.email}`}
              className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-text-secondary transition-colors hover:text-gold-light"
            >
              {BRAND.email}
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}
