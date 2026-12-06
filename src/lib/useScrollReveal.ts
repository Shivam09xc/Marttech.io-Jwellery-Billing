import { useEffect, type RefObject } from 'react'
import { gsap, prefersReducedMotion } from '@/lib/gsap'

interface ScrollRevealOptions {
  selector?: string
  y?: number
  stagger?: number
  duration?: number
  start?: string
}

/**
 * Registers a one-shot GSAP ScrollTrigger stagger reveal scoped to containerRef.
 * Automatically cleans up on unmount and skips motion when reduced-motion is preferred.
 */
export function useScrollReveal(
  containerRef: RefObject<HTMLElement | null>,
  {
    selector = '[data-reveal]',
    y = 22,
    stagger = 0.08,
    duration = 0.75,
    start = 'top 84%',
  }: ScrollRevealOptions = {},
) {
  useEffect(() => {
    const el = containerRef.current
    if (!el || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      const targets = gsap.utils.toArray<HTMLElement>(selector, el)
      if (!targets.length) return

      gsap.from(targets, {
        y,
        opacity: 0,
        duration,
        stagger,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
        },
      })
    }, el)

    return () => ctx.revert()
  }, [containerRef, selector, y, stagger, duration, start])
}
