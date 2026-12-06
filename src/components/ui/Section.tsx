import type { ReactNode } from 'react'

interface ContainerProps {
  children: ReactNode
  className?: string
  narrow?: boolean
}

export function Container({
  children,
  className = '',
  narrow = false,
}: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full px-5 sm:px-8 lg:px-12 ${
        narrow ? 'max-w-5xl' : 'max-w-7xl'
      } ${className}`}
    >
      {children}
    </div>
  )
}

interface SectionProps {
  children: ReactNode
  id?: string
  surface?: 'primary' | 'secondary'
  bordered?: boolean
  className?: string
}

export function Section({
  children,
  id,
  surface = 'primary',
  bordered = false,
  className = '',
}: SectionProps) {
  const bgClass =
    surface === 'secondary' ? 'bg-bg-secondary/52' : 'bg-bg-primary/42'
  const borderClass = bordered ? 'border-t border-border-subtle' : ''

  return (
    <section
      id={id}
      className={`py-20 sm:py-24 lg:py-28 ${bgClass} ${borderClass} ${className}`}
    >
      {children}
    </section>
  )
}

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}: SectionHeaderProps) {
  const alignClasses =
    align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start'

  return (
    <div className={`flex max-w-3xl flex-col gap-4 ${alignClasses} ${className}`}>
      {eyebrow && (
        <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-gold-primary">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl lg:text-5xl lg:leading-[1.1]">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
          {description}
        </p>
      )}
    </div>
  )
}
