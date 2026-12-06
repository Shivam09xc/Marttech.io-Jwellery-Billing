import { useRef } from 'react'
import { CalendarCheck, MessageSquare } from 'lucide-react'
import { useScrollReveal } from '@/lib/useScrollReveal'
import { Button } from '@/components/ui/Button'
import { Container, Section } from '@/components/ui/Section'

export function FinalCtaSection() {
  const ctaRef = useRef<HTMLDivElement>(null)
  useScrollReveal(ctaRef, { stagger: 0.08 })

  return (
    <Section bordered className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-80 opacity-25 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle at 50% 100%, rgba(212,175,55,0.36), transparent 70%)',
        }}
      />

      <Container className="relative z-10">
        <div
          ref={ctaRef}
          data-reveal
          className="glass-panel-gold mx-auto max-w-3xl rounded-sm px-6 py-14 text-center sm:px-12 sm:py-20"
        >
          <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-gold-primary">
            Windows &amp; Linux Desktop
          </span>
          <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-text-primary sm:text-5xl lg:leading-[1.06]">
            Upgrade The Way You Manage Your{' '}
            <span className="text-gold-foil italic">Jewellery Business.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-text-secondary">
            Install Jewellery Billing Software on your showroom workstation or
            connect with MartTech to discuss licensing for your counters.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button
              to="/demo"
              variant="primary"
              size="lg"
              leftIcon={<CalendarCheck className="h-4 w-4" aria-hidden="true" />}
            >
              Request Demo
            </Button>
            <Button
              to="/contact"
              variant="secondary"
              size="lg"
              leftIcon={<MessageSquare className="h-4 w-4" aria-hidden="true" />}
            >
              Contact Us
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  )
}
