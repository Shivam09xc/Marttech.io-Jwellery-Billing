import { ArrowRight, Code2, Cpu, Database, Layers, ShieldCheck, Wrench } from 'lucide-react'
import { BRAND } from '@/styles/tokens'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Container, Section, SectionHeader } from '@/components/ui/Section'

const SOLUTION_AREAS = [
  {
    icon: Layers,
    eyebrow: 'Operations',
    title: 'Custom Billing & POS Systems',
    description:
      'Industry-specific invoicing, tax rules, custom pricing formulas, and thermal or A4 print layouts tailored to your counter workflow.',
  },
  {
    icon: Database,
    eyebrow: 'Inventory',
    title: 'Stock, Ledger & Supply Tracking',
    description:
      'Local-first or multi-branch inventory systems with barcode/SKU tracking, supplier ledgers, and structured audit trails.',
  },
  {
    icon: Cpu,
    eyebrow: 'Platforms',
    title: 'Windows, Linux & Web Applications',
    description:
      'Native-feeling desktop applications for Windows and Linux workstations, or browser-based admin portals when remote access is required.',
  },
  {
    icon: ShieldCheck,
    eyebrow: 'Security',
    title: 'Licensing & Encrypted Backups',
    description:
      'Commercial software builds can include Ed25519 license verification, device binding, and AES-256-GCM encrypted backup pipelines.',
  },
] as const

const ENGAGEMENT_STEPS = [
  {
    step: '01',
    title: 'Requirement Scoping',
    detail:
      'We map your exact billing, inventory, or operational workflow before writing a line of code.',
  },
  {
    step: '02',
    title: 'Interface & Architecture Design',
    detail:
      'You review clean screen layouts and data structures designed for daily staff speed.',
  },
  {
    step: '03',
    title: 'Engineering & Testing',
    detail:
      'MartTech builds, validates, and packages the software for your Windows, Linux, or web environment.',
  },
  {
    step: '04',
    title: 'Deployment & Support',
    detail:
      'Guided workstation setup, staff onboarding, and ongoing maintenance as your business evolves.',
  },
] as const

export function CustomSoftwarePage() {
  return (
    <>
      <Section className="pb-14 sm:pb-16">
        <Container>
          <div className="max-w-3xl">
            <Badge>Custom Software &bull; {BRAND.developer}</Badge>
            <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl lg:text-6xl lg:leading-[1.06]">
              Bespoke Management Software Engineered for Your Business.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-text-secondary sm:text-lg">
              In addition to {BRAND.name}, {BRAND.developer} builds custom
              desktop and web management software for businesses that need
              dedicated tools rather than off-the-shelf compromises.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                to="/contact?topic=custom"
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Discuss Your Project
              </Button>
              <Button to="/features" variant="secondary" size="lg">
                View Jewellery Billing Features
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      <Section surface="secondary" bordered>
        <Container>
          <SectionHeader
            eyebrow="What We Build"
            title="Focused Software Systems, Not Generic Templates"
            description="Every custom project is architected for clarity, speed, and long-term maintainability."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SOLUTION_AREAS.map((area) => {
              const Icon = area.icon
              return (
                <div
                  key={area.title}
                  className="glass-panel rounded-sm p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-gold-primary">
                      {area.eyebrow}
                    </span>
                    <Icon className="h-4 w-4 text-gold-light" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-semibold text-text-primary">
                    {area.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                    {area.description}
                  </p>
                </div>
              )
            })}
          </div>
        </Container>
      </Section>

      <Section bordered>
        <Container>
          <SectionHeader
            eyebrow="Delivery Process"
            title="How MartTech Builds Your Software"
            description="A transparent, milestone-driven process from initial workflow discovery to workstation rollout."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {ENGAGEMENT_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-sm border border-border-subtle bg-bg-card p-6"
              >
                <div className="flex items-center justify-between border-b border-border-subtle pb-4">
                  <span className="font-mono-tech text-sm font-medium text-gold-light">
                    {item.step}
                  </span>
                  <Wrench className="h-3.5 w-3.5 text-text-muted" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-text-primary">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-sm border border-border-gold/40 bg-bg-secondary p-8 sm:flex-row sm:items-center sm:p-10">
            <div className="flex items-start gap-4">
              <span className="mt-1 hidden h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-border-gold/40 bg-bg-card text-gold-light sm:inline-flex">
                <Code2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-3xl font-semibold text-text-primary">
                  Have a custom software requirement?
                </h2>
                <p className="mt-1.5 text-sm text-text-secondary">
                  Share your workflow and platform needs with {BRAND.developer}{' '}
                  to schedule a scoping discussion.
                </p>
              </div>
            </div>
            <Button
              to="/contact?topic=custom"
              variant="primary"
              size="md"
              className="shrink-0"
            >
              Contact MartTech
            </Button>
          </div>
        </Container>
      </Section>
    </>
  )
}
