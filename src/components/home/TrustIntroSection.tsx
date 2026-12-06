import { useRef } from 'react'
import { Cpu, HardDrive, Monitor } from 'lucide-react'
import { useScrollReveal } from '@/lib/useScrollReveal'
import { BRAND } from '@/styles/tokens'
import { Container, Section } from '@/components/ui/Section'

const ARCHITECTURE_PILLARS = [
  {
    icon: HardDrive,
    tag: '01 / Local Core',
    title: 'Offline-First Desktop Core',
    detail:
      'Billing, inventory lookups, and customer ledgers run directly against a local SQLite database—keeping counter operations responsive even when internet connectivity drops.',
  },
  {
    icon: Cpu,
    tag: '02 / Purpose-Built',
    title: 'Engineered by MartTech',
    detail:
      'Purpose-built for jewellery retail workflows rather than generic POS templates, combining metal rate precision, making-charge rules, and cryptographic license security.',
  },
  {
    icon: Monitor,
    tag: '03 / Cross-Platform',
    title: 'Native Windows & Linux Support',
    detail:
      'Deploy consistently across Windows and Linux showroom workstations with unified data structures and encrypted cloud backup support.',
  },
] as const

export function TrustIntroSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  useScrollReveal(sectionRef, { stagger: 0.1 })

  return (
    <Section surface="secondary" bordered>
      <Container>
        <div
          ref={sectionRef}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16"
        >
          <div data-reveal className="lg:col-span-5">
            <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-gold-primary">
              About The Software
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl lg:text-[44px] lg:leading-[1.08]">
              Built for Showrooms That Cannot Afford{' '}
              <span className="text-gold-foil italic">Downtime.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-text-secondary">
              {BRAND.name}, developed by{' '}
              <span className="text-text-primary">{BRAND.developer}</span>, is a
              dedicated desktop billing and shop management application designed
              around the real operational rhythm of jewellery businesses.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-text-secondary">
              Your business records stay on your own workstation first, while
              license verification and encrypted cloud backups work seamlessly
              alongside daily counter operations.
            </p>
          </div>

          <div className="flex flex-col divide-y divide-border-subtle border-y border-border-subtle lg:col-span-7">
            {ARCHITECTURE_PILLARS.map((pillar) => {
              const Icon = pillar.icon
              return (
                <div
                  key={pillar.title}
                  data-reveal
                  className="group flex flex-col gap-4 py-6 transition-colors duration-200 hover:bg-white/[0.015] sm:flex-row sm:items-start sm:gap-6 sm:px-3"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-border-gold/50 bg-bg-card text-gold-light transition-colors duration-200 group-hover:border-gold-primary group-hover:bg-gold-primary/10">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-gold-primary/80">
                      {pillar.tag}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-text-primary">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </Container>
    </Section>
  )
}
