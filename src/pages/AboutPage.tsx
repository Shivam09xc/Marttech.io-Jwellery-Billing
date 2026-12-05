import { Compass, Database, Layers, Shield } from 'lucide-react'
import { BRAND } from '@/styles/tokens'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Container, Section, SectionHeader } from '@/components/ui/Section'

const PRINCIPLES = [
  {
    icon: Database,
    title: 'Local-First Ownership',
    description:
      'Jewellery businesses handle sensitive customer ledgers and high-value stock records. Our Jewellery Billing Software stores operational data locally in SQLite so your showroom stays fast and independent.',
  },
  {
    icon: Shield,
    title: 'Verifiable Security',
    description:
      'From Ed25519 license verification to AES-256-GCM encrypted cloud backups, security is engineered into the architecture rather than added as an afterthought.',
  },
  {
    icon: Layers,
    title: 'Built for Real Counter Workflows',
    description:
      'Every screen—from metal rate updates to GST invoice generation—is designed to reduce friction for showroom staff during peak hours.',
  },
  {
    icon: Compass,
    title: 'Windows & Linux Parity',
    description:
      'Whether a showroom standardizes on Windows workstations or Linux desktops, MartTech delivers a consistent, native desktop experience.',
  },
] as const

export function AboutPage() {
  return (
    <>
      <Section className="pb-14 sm:pb-16">
        <Container>
          <div className="max-w-3xl">
            <Badge>About {BRAND.developer}</Badge>
            <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl lg:text-6xl lg:leading-[1.06]">
              Software Craftsmanship for the Jewellery Trade.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-text-secondary sm:text-lg">
              {BRAND.developer} created {BRAND.name} with a focused purpose: to
              give jewellery retailers a dependable, refined desktop application
              that respects both precision accounting and daily counter speed.
            </p>
          </div>
        </Container>
      </Section>

      <Section surface="secondary" bordered>
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Our Vision"
                title="Why We Built Jewellery Billing Software"
                description="Generic retail billing tools rarely understand purity tiers, stone deductions, making charges, or the need for uninterrupted offline reliability."
              />
            </div>

            <div className="space-y-5 text-base leading-relaxed text-text-secondary lg:col-span-7">
              <p>
                In a busy jewellery showroom, billing software cannot lag,
                depend on unstable browser tabs, or stall when internet
                connectivity fluctuates. {BRAND.developer} designed{' '}
                {BRAND.name} as a dedicated native desktop application built on
                an offline-first SQLite core.
              </p>
              <p>
                At the same time, modern businesses need clean invoice
                presentation, clear business reporting, device-bound licensing,
                and encrypted off-site backups. By combining local-first
                performance with Ed25519 licensing and AES-256-GCM cloud
                backups, {BRAND.name} brings enterprise-grade discipline to
                showrooms of every size.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section bordered>
        <Container>
          <SectionHeader
            eyebrow="Engineering Principles"
            title="What Guides Every Release"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PRINCIPLES.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="rounded-sm border border-border-subtle bg-bg-card p-7"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-border-gold/40 bg-bg-secondary text-gold-light">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h2 className="mt-5 font-display text-2xl font-semibold text-text-primary">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Button to="/features" variant="primary" size="md">
              Explore Features
            </Button>
            <Button to="/contact" variant="secondary" size="md">
              Connect with MartTech
            </Button>
          </div>
        </Container>
      </Section>
    </>
  )
}
