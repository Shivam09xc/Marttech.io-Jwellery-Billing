import { useEffect, useRef, type ReactNode } from 'react'
import { gsap, prefersReducedMotion } from '@/lib/gsap'
import { Badge } from '@/components/ui/Badge'
import { Container, Section } from '@/components/ui/Section'

interface PageHeroProps {
  badge: ReactNode
  title: ReactNode
  description: string
  children?: ReactNode
}

export function PageHero({
  badge,
  title,
  description,
  children,
}: PageHeroProps) {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (prefersReducedMotion() || !heroRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('[data-page-hero]', {
        y: 20,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  return (
    <Section className="relative overflow-hidden pb-14 sm:pb-16">
      <div
        aria-hidden="true"
        className="bg-atelier-grid pointer-events-none absolute inset-0 opacity-65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 h-[420px] w-[680px] -translate-x-1/2 rounded-full opacity-25 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,55,0.32) 0%, transparent 70%)',
        }}
      />
      <Container className="relative z-10">
        <div ref={heroRef} className="max-w-3xl">
          <div data-page-hero>
            <Badge>{badge}</Badge>
          </div>
          <h1
            data-page-hero
            className="mt-6 font-display text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl lg:text-6xl lg:leading-[1.06]"
          >
            {title}
          </h1>
          <p
            data-page-hero
            className="mt-6 text-base leading-relaxed text-text-secondary sm:text-lg"
          >
            {description}
          </p>
        </div>
        {children && <div className="mt-10">{children}</div>}
      </Container>
    </Section>
  )
}
