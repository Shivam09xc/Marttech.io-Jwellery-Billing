import { useRef } from 'react'
import { useScrollReveal } from '@/lib/useScrollReveal'
import { Container, Section, SectionHeader } from '@/components/ui/Section'
import { Tilt3DCard } from '@/components/ui/Tilt3DCard'

const ONBOARDING_STEPS = [
  {
    step: '01',
    title: 'Request your software',
    detail:
      'Connect with MartTech to schedule a walkthrough or request your workstation setup.',
  },
  {
    step: '02',
    title: 'Install on Windows or Linux',
    detail:
      'Run the native setup package on your showroom Windows or Linux workstation.',
  },
  {
    step: '03',
    title: 'Receive a license key',
    detail:
      'Obtain your commercial Ed25519-signed license key from MartTech.',
  },
  {
    step: '04',
    title: 'Activate the software',
    detail:
      'Bind your workstation securely through the built-in License Checker.',
  },
  {
    step: '05',
    title: 'Start daily counter billing',
    detail:
      'Configure daily metal rates, add inventory, and begin generating GST invoices.',
  },
] as const

export function HowItWorksSection() {
  const gridRef = useRef<HTMLDivElement>(null)
  useScrollReveal(gridRef, { stagger: 0.08 })

  return (
    <Section id="how-it-works" bordered>
      <Container>
        <SectionHeader
          eyebrow="Getting Started"
          title="From Setup to Daily Counter Operations"
          description="A straightforward setup process designed to get your showroom running without complex server configuration."
        />

        <div
          ref={gridRef}
          className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5"
        >
          {ONBOARDING_STEPS.map((item) => (
            <div key={item.step} data-reveal className="h-full">
              <Tilt3DCard intensity={4} className="h-full">
                <div className="glass-panel relative flex h-full flex-col justify-between rounded-sm p-6 transition-colors duration-200 hover:border-border-gold">
                  <div>
                    <div className="flex items-center justify-between border-b border-border-subtle pb-4">
                      <span className="font-mono-tech text-sm font-medium text-gold-light">
                        {item.step}
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-gold-primary/80" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-text-primary">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </Tilt3DCard>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
