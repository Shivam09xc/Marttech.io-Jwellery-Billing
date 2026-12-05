import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  tone?: 'gold' | 'neutral'
  className?: string
}

export function Badge({ children, tone = 'gold', className = '' }: BadgeProps) {
  const toneClasses =
    tone === 'gold'
      ? 'border-border-gold bg-gold-primary/[0.06] text-gold-light'
      : 'border-border-subtle bg-bg-card text-text-secondary'

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-sm border px-2.5 py-1 font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] ${toneClasses} ${className}`}
    >
      {children}
    </span>
  )
}
