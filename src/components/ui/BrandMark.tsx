import { Link } from 'react-router-dom'
import { BRAND } from '@/styles/tokens'

interface BrandMarkProps {
  showDeveloper?: boolean
  size?: 'sm' | 'md'
}

export function BrandMark({ showDeveloper = false, size = 'md' }: BrandMarkProps) {
  const iconSize = size === 'sm' ? 'h-7 w-7' : 'h-8 w-8'

  return (
    <Link
      to="/"
      className="group inline-flex items-center gap-3 focus-visible:outline-none"
      aria-label={`${BRAND.name} by ${BRAND.developer} — Home`}
    >
      <span className="relative flex items-center justify-center rounded-lg border border-border-gold bg-bg-secondary p-1.5 transition-colors duration-200 group-hover:border-gold-primary/60">
        <svg
          className={iconSize}
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M18 4L31 13.5L18 32L5 13.5L18 4Z"
            stroke="#D4AF37"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M5 13.5H31" stroke="#F3D98B" strokeWidth="1.2" />
          <path
            d="M11.5 9L18 32L24.5 9"
            stroke="#D4AF37"
            strokeOpacity="0.6"
            strokeWidth="1.1"
          />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span className="font-display text-xl font-semibold tracking-wide text-text-primary transition-colors duration-200 group-hover:text-gold-light sm:text-[22px]">
          {BRAND.developer}
        </span>
        {showDeveloper && (
          <span className="mt-1 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-text-secondary">
            {BRAND.name}
          </span>
        )}
      </span>
    </Link>
  )
}
