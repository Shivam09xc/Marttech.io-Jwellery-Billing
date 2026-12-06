import { useRef } from 'react'
import {
  BarChart3,
  CloudUpload,
  Coins,
  FileText,
  Gem,
  KeyRound,
  Laptop,
  Receipt,
  Users,
  WifiOff,
} from 'lucide-react'
import { useScrollReveal } from '@/lib/useScrollReveal'
import { Container, Section, SectionHeader } from '@/components/ui/Section'
import { Tilt3DCard } from '@/components/ui/Tilt3DCard'

const LEDGER_CAPABILITIES = [
  {
    icon: Users,
    tag: 'CRM & Accounts',
    title: 'Customer Management',
    description:
      'Maintain detailed customer profiles, contact records, invoice histories, and advance or pending balance ledgers in one searchable workspace.',
  },
  {
    icon: Gem,
    tag: 'Stock & Purity',
    title: 'Jewellery Item Management',
    description:
      'Catalog ornaments by metal type, purity, gross weight, net weight, stone weight, and hallmark details for accurate counter lookup.',
  },
  {
    icon: BarChart3,
    tag: 'Insights',
    title: 'Business Reports',
    description:
      'Review daily sales summaries, metal-wise movement, GST totals, and operational reports to keep showroom accounting clear.',
  },
] as const

const CONTINUITY_CAPABILITIES = [
  {
    index: '01',
    icon: KeyRound,
    title: 'Online License Management',
    description:
      'Verify commercial licenses online with cryptographic integrity and clear status visibility.',
  },
  {
    index: '02',
    icon: Laptop,
    title: 'Device Activation Management',
    description:
      'Bind and manage authorized showroom workstations across Windows and Linux deployments.',
  },
  {
    index: '03',
    icon: CloudUpload,
    title: 'Encrypted Cloud Backup',
    description:
      'Protect business records with AES-256-GCM encrypted cloud backups you can restore when needed.',
  },
  {
    index: '04',
    icon: WifiOff,
    title: 'Offline Working Support',
    description:
      'Continue billing and managing stock without internet access, backed by a configurable offline grace period.',
  },
] as const

export function FeaturesShowcaseSection() {
  const showcaseRef = useRef<HTMLDivElement>(null)
  useScrollReveal(showcaseRef, { stagger: 0.08 })

  return (
    <Section id="features" bordered>
      <Container>
        <SectionHeader
          eyebrow="Core Capabilities"
          title="Everything Required to Run a Precision Jewellery Counter"
          description="Ten integrated modules designed for daily billing speed, accurate metal accounting, and reliable license & data continuity."
        />

        {/* Composition 1: Asymmetric Bento Spotlight */}
        <div ref={showcaseRef}>
          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div data-reveal className="lg:col-span-7">
              <Tilt3DCard intensity={2.5} className="h-full">
                <div className="glass-panel-gold flex h-full flex-col justify-between rounded-sm p-7 sm:p-9">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border-gold/50 bg-bg-secondary text-gold-light">
                  <Receipt className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-gold-primary">
                  Point of Sale
                </span>
              </div>
              <h3 className="mt-6 font-display text-3xl font-semibold text-text-primary">
                Smart Jewellery Billing
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-secondary sm:text-base">
                Calculate net weight, purity, wastage, making charges, stone
                deductions, and GST in seconds—built to eliminate manual
                calculator errors at the sales counter.
              </p>
            </div>

            <div className="mt-8 rounded-sm border border-border-subtle bg-bg-secondary p-4 font-mono-tech text-xs">
              <div className="flex items-center justify-between border-b border-border-subtle pb-2 text-[10px] uppercase tracking-wider text-text-muted">
                <span>Live Calculation Breakdown</span>
                <span className="text-gold-primary">22K 916 Gold</span>
              </div>
              <div className="mt-3 space-y-2 text-[11px]">
                <div className="flex justify-between text-text-secondary">
                  <span>Gross / Net Weight</span>
                  <span className="text-text-primary">26.400g / 24.500g</span>
                </div>
                <div className="flex justify-between text-text-secondary">
                  <span>Making &amp; Wastage</span>
                  <span className="text-text-primary">10.5% Applied</span>
                </div>
                <div className="flex justify-between border-t border-border-subtle pt-2 text-gold-light">
                  <span>Taxable + 3% GST</span>
                  <span>Instant Invoice Ready</span>
                </div>
              </div>
            </div>
                </div>
              </Tilt3DCard>
            </div>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <div data-reveal className="glass-panel flex-1 rounded-sm p-7 transition-colors duration-200 hover:border-border-gold/50">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border-subtle bg-bg-secondary text-gold-light">
                  <Coins className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-text-muted">
                  Daily Rates
                </span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold text-text-primary">
                Gold &amp; Silver Rate Management
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                Update 24K, 22K, 18K gold and silver rates across the showroom
                so every new bill reflects accurate prevailing metal pricing.
              </p>
            </div>

            <div className="glass-panel flex-1 rounded-sm p-7">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border-subtle bg-bg-secondary text-gold-light">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-text-muted">
                  Print &amp; Export
                </span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold text-text-primary">
                Professional Invoice Generation
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                Generate clean, GST-compliant invoices with itemized weights,
                purity, HUID references, and your showroom identity.
              </p>
            </div>
          </div>
        </div>

        {/* Composition 2: Editorial Ledger Rows */}
        <div data-reveal className="mt-10 divide-y divide-border-subtle rounded-sm border border-border-subtle bg-bg-secondary">
          {LEDGER_CAPABILITIES.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="grid grid-cols-1 items-center gap-4 p-6 sm:p-8 lg:grid-cols-12 lg:gap-8"
              >
                <div className="flex items-center gap-4 lg:col-span-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-border-subtle bg-bg-card text-gold-light">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-gold-primary">
                      {item.tag}
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-text-primary">
                      {item.title}
                    </h3>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-text-secondary lg:col-span-8">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Composition 3: System & Continuity Strip */}
        <div data-reveal className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-border-subtle bg-border-subtle sm:grid-cols-2 lg:grid-cols-4">
          {CONTINUITY_CAPABILITIES.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="flex flex-col justify-between bg-bg-primary p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs text-gold-primary">
                      {item.index}
                    </span>
                    <Icon className="h-4 w-4 text-text-secondary" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                    {item.description}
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
