import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

interface BaseButtonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  children: ReactNode
  className?: string
}

type RouterLinkButtonProps = BaseButtonProps & {
  to: string
  href?: never
}

type AnchorButtonProps = BaseButtonProps & {
  href: string
  to?: never
  target?: string
  rel?: string
}

type NativeButtonProps = BaseButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: never
    href?: never
  }

export type ButtonProps =
  | RouterLinkButtonProps
  | AnchorButtonProps
  | NativeButtonProps

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-to-r from-[#D4AF37] via-[#E5C45A] to-[#D4AF37] text-[#080808] font-semibold hover:brightness-110 active:brightness-95 border border-gold-light/60 shadow-[0_12px_32px_-12px_rgba(212,175,55,0.55)]',
  secondary:
    'bg-white/[0.02] text-gold-light border border-border-gold hover:border-gold-primary hover:bg-gold-primary/[0.09] font-medium backdrop-blur-sm',
  ghost:
    'bg-transparent text-text-secondary hover:text-text-primary border border-transparent hover:border-border-subtle font-medium',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-xs tracking-[0.06em]',
  md: 'h-11 px-6 text-sm tracking-[0.04em]',
  lg: 'h-12 px-7 text-sm tracking-[0.04em]',
}

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    leftIcon,
    rightIcon,
    children,
    className = '',
  } = props

  const classes = [
    'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-sm transition-all duration-200 cursor-pointer select-none whitespace-nowrap hover:-translate-y-0.5 active:translate-y-0',
    'disabled:opacity-50 disabled:pointer-events-none',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ].join(' ')

  const content = (
    <>
      {leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && (
        <span className="inline-flex shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
          {rightIcon}
        </span>
      )}
    </>
  )

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={classes}>
        {content}
      </Link>
    )
  }

  if ('href' in props && props.href) {
    return (
      <a
        href={props.href}
        target={props.target}
        rel={props.rel}
        className={classes}
      >
        {content}
      </a>
    )
  }

  const {
    variant: _v,
    size: _s,
    leftIcon: _l,
    rightIcon: _r,
    children: _c,
    className: _cn,
    type = 'button',
    ...rest
  } = props as NativeButtonProps

  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  )
}
