import { Link } from 'react-router-dom'
import { FOOTER_COLUMNS } from '@/config/navigation'
import { BRAND } from '@/styles/tokens'
import { BrandMark } from '@/components/ui/BrandMark'
import { Container } from '@/components/ui/Section'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {

  return (
    <footer className="border-t border-border-subtle bg-bg-secondary">
      <Container className="py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col gap-5 lg:col-span-5">
            <BrandMark showDeveloper />
            <p className="max-w-sm text-sm leading-relaxed text-text-secondary">
              {BRAND.product}. Engineered by {BRAND.developer} for modern
              jewellery showrooms requiring accurate billing, inventory
              control, and dependable offline-first desktop performance.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-text-muted">
              <span className="rounded-sm border border-border-subtle bg-bg-card px-2.5 py-1 text-text-secondary">
                Windows
              </span>
              <span className="rounded-sm border border-border-subtle bg-bg-card px-2.5 py-1 text-text-secondary">
                Linux
              </span>
              <span className="text-gold-primary">{BRAND.version}</span>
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
                        className="text-sm text-text-secondary transition-colors duration-200 hover:text-gold-light"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border-subtle pt-8 text-xs text-text-muted sm:flex-row sm:items-center">
          <p>
            &copy; {CURRENT_YEAR} {BRAND.developer}. All rights reserved.{' '}
            <span className="text-text-secondary">{BRAND.name}</span> is a
            commercial desktop product.
          </p>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em]">
            {BRAND.email}
          </p>
        </div>
      </Container>
    </footer>
  )
}
