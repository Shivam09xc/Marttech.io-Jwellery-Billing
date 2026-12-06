import { useRef } from 'react'
import { ArrowRight, Code2, Cpu, Layers, ShieldCheck } from 'lucide-react'
import { useScrollReveal } from '@/lib/useScrollReveal'
import { BRAND } from '@/styles/tokens'
import { Button } from '@/components/ui/Button'
import { Container, Section } from '@/components/ui/Section'
import { Tilt3DCard } from '@/components/ui/Tilt3DCard'

const CUSTOM_CAPABILITIES = [
  {
    index: '01',
    icon: Layers,
    title: 'Tailored Business Workflows',
    description:
      'Billing, inventory, staff operations, and reporting built around how your business actually operates—without forcing generic templates.',
  },
  {
    index: '02',
    icon: Cpu,
    title: 'Desktop & Cross-Platform Engineering',
    description:
      'Native-speed Windows and Linux desktop applications or modern web platforms with local-first SQLite reliability.',
  },
  {
    index: '03',
    icon: ShieldCheck,
    title: 'Secure Licensing & Data Control',
    description:
      'Optional Ed25519 licensing, role-based access, and AES-256-GCM encrypted backups modeled on our commercial architecture.',
  },
  {
    index: '04',
    icon: Code2,
    title: 'Direct MartTech Collaboration',
    description:
      'Work directly with the engineering team from requirement scoping and UI prototyping to deployment and long-term support.',
  },
] as const

export function CustomSoftwareSection() {
  const customRef = useRef<HTMLDivElement>(null)
  useScrollReveal(customRef, { stagger: 0.08 })

  return (
    <Section id="custom-software" bordered>
      <Container>
        <div
          ref={customRef}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16"
        >
          <div data-reveal className="lg:col-span-5">
            <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-gold-primary">
              Bespoke Engineering &bull; {BRAND.developer}
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl lg:text-5xl lg:leading-[1.08]">
              Custom Management Software, Built to Order.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-text-secondary">
              Beyond {BRAND.name}, {BRAND.developer} partners with businesses to
              design and build custom management software—from specialized
              billing and stock systems to internal operational dashboards.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-text-secondary">
              Every custom build follows the same discipline: clean typography,
              dependable offline-capable storage, and zero unnecessary bloat.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                to="/contact?topic=custom"
                variant="primary"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Request Custom Build
              </Button>
              <Button to="/custom-software" variant="secondary" size="md">
                Explore Custom Solutions
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {CUSTOM_CAPABILITIES.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} data-reveal className="h-full">
                  <Tilt3DCard intensity={4} className="h-full">
                  <div className="glass-panel flex h-full flex-col justify-between rounded-sm p-6 sm:p-7">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono-tech text-xs text-gold-primary">
                          {item.index}
                        </span>
                        <Icon
                          className="h-4 w-4 text-gold-light"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-5 font-display text-2xl font-semibold text-text-primary">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  </Tilt3DCard>
                </div>
              )
            })}
          </div>
        </div>
      </Container>
    </Section>
  )
}
