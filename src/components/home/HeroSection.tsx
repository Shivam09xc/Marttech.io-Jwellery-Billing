import { Suspense, lazy, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Download, Sparkles } from 'lucide-react'
import { BRAND, MOTION } from '@/styles/tokens'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Section'
import { Tilt3DCard } from '@/components/ui/Tilt3DCard'

const HeroDiamondScene = lazy(() =>
  import('@/components/3d/HeroDiamondScene').then((m) => ({
    default: m.HeroDiamondScene,
  })),
)

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const primaryY = useTransform(scrollYProgress, [0, 1], [0, 48])
  const primaryRotateX = useTransform(scrollYProgress, [0, 1], [3, 0])
  const secondaryY = useTransform(scrollYProgress, [0, 1], [0, -28])

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden border-b border-border-subtle bg-bg-primary pt-12 pb-24 sm:pt-16 sm:pb-32 lg:pt-20 lg:pb-36"
    >
      {/* Subtle architectural coordinate grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #D4AF37 1px, transparent 1px), linear-gradient(to bottom, #D4AF37 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Ambient royal gold radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[620px] w-[980px] -translate-x-1/2 rounded-full opacity-30 blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,55,0.28) 0%, rgba(212,175,55,0.06) 45%, transparent 72%)',
        }}
      />

      <Container className="relative z-10">
        {/* Top Split Stage: Editorial Copy + Interactive 3D Diamond Sculpture */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="text-center lg:col-span-7 lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: MOTION.durationBase,
                ease: MOTION.easeEditorial,
              }}
              className="flex justify-center lg:justify-start"
            >
              <Badge>
                <Sparkles className="h-3 w-3 text-gold-primary" aria-hidden="true" />
                <span>{BRAND.developer}</span>
                <span className="text-gold-primary/60">&bull;</span>
                <span>Windows &amp; Linux Desktop</span>
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: MOTION.durationSlow,
                delay: 0.06,
                ease: MOTION.easeEditorial,
              }}
              className="mt-7 font-display text-4xl font-semibold tracking-tight text-text-primary sm:text-6xl lg:text-[68px] lg:leading-[1.03]"
            >
              Modern Jewellery Business.{' '}
              <span className="bg-gradient-to-r from-[#F3D98B] via-[#D4AF37] to-[#F3D98B] bg-clip-text text-transparent">
                Smarter Management.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: MOTION.durationSlow,
                delay: 0.12,
                ease: MOTION.easeEditorial,
              }}
              className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg lg:mx-0"
            >
              Experience powerful jewellery billing, intelligent shop management
              and secure licensing with {BRAND.developer}&rsquo;s{' '}
              <span className="text-text-primary">{BRAND.name}</span>.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: MOTION.durationSlow,
                delay: 0.18,
                ease: MOTION.easeEditorial,
              }}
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
                to="/download"
                variant="secondary"
                size="lg"
                leftIcon={<Download className="h-4 w-4" aria-hidden="true" />}
              >
                Download Software
              </Button>
            </motion.div>
          </div>

          {/* Interactive 3D Faceted Diamond & Gold Orbital Sculpture */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.1,
              ease: MOTION.easeEditorial,
            }}
            className="relative mx-auto h-[300px] w-full max-w-[440px] sm:h-[360px] lg:col-span-5 lg:h-[420px] lg:max-w-none"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full opacity-40 blur-[70px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(212,175,55,0.38) 0%, transparent 70%)',
              }}
            />
            <Suspense fallback={null}>
              <HeroDiamondScene />
            </Suspense>
          </motion.div>
        </div>

        {/* Layered 3D-Tilted Real Desktop Software Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.26,
            ease: MOTION.easeEditorial,
          }}
          className="relative mx-auto mt-12 max-w-5xl sm:mt-16"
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
        </motion.div>
      </Container>
    </section>
  )
}
