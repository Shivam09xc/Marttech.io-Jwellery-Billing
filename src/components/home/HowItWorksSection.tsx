import { Container, Section, SectionHeader } from '@/components/ui/Section'

const ONBOARDING_STEPS = [
  {
    step: '01',
    title: 'Download the application',
    detail:
      'Get the official Jewellery Billing Software desktop installer directly from MartTech.',
  },
  {
    step: '02',
    title: 'Install it on Windows or Linux',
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
    title: 'Start managing jewellery business operations',
    detail:
      'Configure daily metal rates, add inventory, and begin generating GST invoices.',
  },
] as const

export function HowItWorksSection() {
  return (
    <Section id="how-it-works" bordered>
      <Container>
        <SectionHeader
          eyebrow="Getting Started"
          title="From Download to Daily Counter Operations"
          description="A straightforward setup process designed to get your showroom running without complex server configuration."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
          {ONBOARDING_STEPS.map((item) => (
            <div
              key={item.step}
              className="glass-panel relative flex flex-col justify-between rounded-sm p-6"
            >
              <div>
                <div className="flex items-center justify-between border-b border-border-subtle pb-4">
                  <span className="font-mono-tech text-sm font-medium text-gold-light">
                    {item.step}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-primary/70" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-text-primary">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
