import { Suspense, lazy, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, CalendarCheck, CheckCircle2, Sparkles } from 'lucide-react'
import { gsap, prefersReducedMotion } from '@/lib/gsap'
import { BRAND } from '@/styles/tokens'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Section'
import { Tilt3DCard } from '@/components/ui/Tilt3DCard'

const HeroDiamondScene = lazy(() =>
  import('@/components/3d/HeroDiamondScene').then((m) => ({
    default: m.HeroDiamondScene,
  })),
)

const HERO_SIGNALS = [
  'Offline-First SQLite Core',
  'Ed25519 Cryptographic Licensing',
  'AES-256-GCM Cloud Backups',
  'Windows & Linux Native',
] as const

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const primaryY = useTransform(scrollYProgress, [0, 1], [0, 52])
  const primaryRotateX = useTransform(scrollYProgress, [0, 1], [3, 0])
  const secondaryY = useTransform(scrollYProgress, [0, 1], [0, -32])

  useEffect(() => {
    if (prefersReducedMotion() || !heroRef.current) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out', duration: 0.85 },
      })

      tl.from('[data-hero-reveal="badge"]', { y: 16, opacity: 0 })
        .from('[data-hero-reveal="title"]', { y: 26, opacity: 0 }, '-=0.58')
        .from('[data-hero-reveal="copy"]', { y: 18, opacity: 0 }, '-=0.6')
        .from('[data-hero-reveal="actions"]', { y: 16, opacity: 0 }, '-=0.62')
        .from(
          '[data-hero-reveal="signals"] > li',
          { y: 12, opacity: 0, stagger: 0.07, duration: 0.55 },
          '-=0.52',
        )
        .from(
          '[data-hero-reveal="scene"]',
          { scale: 0.92, opacity: 0, duration: 1 },
          0.12,
        )
        .from(
          '[data-hero-reveal="showcase"]',
          { y: 34, opacity: 0, duration: 0.9 },
          0.26,
        )
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden border-b border-border-subtle bg-bg-primary/32 pt-12 pb-24 sm:pt-16 sm:pb-32 lg:pt-20 lg:pb-36"
    >
      {/* Subtle architectural coordinate grid */}
      <div
        aria-hidden="true"
        className="bg-atelier-grid pointer-events-none absolute inset-0 opacity-75"
      />

      {/* Ambient royal gold radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-[640px] w-[1020px] -translate-x-1/2 rounded-full opacity-35 blur-[150px]"
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,55,0.32) 0%, rgba(212,175,55,0.06) 45%, transparent 72%)',
        }}
      />

      <Container className="relative z-10">
        {/* Top Split Stage: Editorial Copy + Interactive 3D Diamond Sculpture */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="text-center lg:col-span-7 lg:text-left">
            <div
              data-hero-reveal="badge"
              className="flex justify-center lg:justify-start"
            >
              <Badge>
                <Sparkles className="h-3 w-3 text-gold-primary" aria-hidden="true" />
                <span>{BRAND.developer}</span>
                <span className="text-gold-primary/60">&bull;</span>
                <span>{BRAND.version} Desktop Suite</span>
              </Badge>
            </div>

            <h1
              data-hero-reveal="title"
              className="mt-7 font-display text-4xl font-semibold tracking-tight text-text-primary sm:text-6xl lg:text-[70px] lg:leading-[1.02]"
            >
              Modern Jewellery Business.{' '}
              <span className="text-gold-foil italic">Smarter Management.</span>
            </h1>

            <p
              data-hero-reveal="copy"
              className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg lg:mx-0"
            >
              Experience precision jewellery billing, intelligent showroom
              inventory, and cryptographic licensing with {BRAND.developer}&rsquo;s{' '}
              <span className="text-text-primary">{BRAND.name}</span>.
            </p>

            <div
              data-hero-reveal="actions"
              className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
            >
              <Button
                to="/features"
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Explore Features
              </Button>
              <Button
                to="/demo"
                variant="secondary"
                size="lg"
                leftIcon={<CalendarCheck className="h-4 w-4" aria-hidden="true" />}
              >
                Request Demo
              </Button>
            </div>

            <ul
              data-hero-reveal="signals"
              className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 lg:justify-start"
            >
              {HERO_SIGNALS.map((signal) => (
                <li
                  key={signal}
                  className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-text-secondary"
                >
                  <CheckCircle2
                    className="h-3.5 w-3.5 text-gold-primary"
                    aria-hidden="true"
                  />
                  <span>{signal}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive 3D Faceted Diamond & Gold Orbital Sculpture */}
          <div
            data-hero-reveal="scene"
            className="relative mx-auto h-[300px] w-full max-w-[440px] sm:h-[360px] lg:col-span-5 lg:h-[440px] lg:max-w-none"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full opacity-45 blur-[72px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(212,175,55,0.4) 0%, transparent 70%)',
              }}
            />
            <Suspense fallback={null}>
              <HeroDiamondScene />
            </Suspense>
          </div>
        </div>

        {/* Layered 3D-Tilted Real Desktop Software Showcase */}
        <div
          data-hero-reveal="showcase"
          className="relative mx-auto mt-14 max-w-5xl sm:mt-16"
          style={{ perspective: '1400px' }}
        >
          <motion.div style={{ y: primaryY, rotateX: primaryRotateX }}>
            <Tilt3DCard intensity={3.5}>
              <div className="glass-panel-gold relative overflow-hidden rounded-sm p-1.5 shadow-[0_40px_100px_-24px_rgba(0,0,0,0.95),0_0_80px_-24px_rgba(212,175,55,0.18)] sm:p-2.5">
                <div className="aspect-[16/9] w-full overflow-hidden rounded-sm bg-[#0B0B0B]">
                  <img
                    src="/screenshots/Screenshot%202026-11-28%20200327.png"
                    alt="Jewellery Billing Software — Smart Daily Dashboard"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </Tilt3DCard>
          </motion.div>

          {/* Secondary layered billing card with counter-parallax & 3D tilt */}
          <motion.div
            style={{ y: secondaryY }}
            className="mt-5 lg:absolute lg:-right-8 lg:-bottom-12 lg:mt-0 lg:w-[410px]"
          >
            <Tilt3DCard intensity={5}>
              <div className="glass-panel-gold overflow-hidden rounded-sm p-1.5 shadow-[0_28px_70px_-16px_rgba(0,0,0,0.98)]">
                <div className="aspect-[16/9] w-full overflow-hidden rounded-sm bg-[#0B0B0B]">
                  <img
                    src="/screenshots/Screenshot%202026-11-28%20200347.png"
                    alt="Jewellery Billing Software — New Bill Interface"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </Tilt3DCard>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
