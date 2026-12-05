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
    'bg-gold-primary text-[#090909] font-semibold hover:bg-gold-light active:bg-gold-primary border border-gold-primary shadow-[0_0_0_1px_rgba(212,175,55,0.2)]',
  secondary:
    'bg-transparent text-gold-light border border-border-gold hover:border-gold-primary hover:bg-gold-primary/[0.08] font-medium',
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
    'inline-flex items-center justify-center gap-2.5 rounded-sm transition-all duration-200 cursor-pointer select-none whitespace-nowrap',
    'disabled:opacity-50 disabled:pointer-events-none',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ].join(' ')

  const content = (
    <>
      {leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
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
