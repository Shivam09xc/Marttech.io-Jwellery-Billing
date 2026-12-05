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
import { AppMockupPreview } from '@/components/ui/AppMockupPreview'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Container, Section, SectionHeader } from '@/components/ui/Section'
import type { ScreenId } from '@/data/screenshots'

interface FeatureChapter {
  eyebrow: string
  title: string
  summary: string
  screenId: ScreenId
  imageSrc?: string
  imageAlt?: string
  items: {
    icon: typeof Receipt
    name: string
    detail: string
  }[]
}

const FEATURE_CHAPTERS: FeatureChapter[] = [
  {
    eyebrow: '01 — Counter & Invoicing',
    title: 'Smart Billing, Metal Rates & GST Invoices',
    summary:
      'Built for fast, error-free counter checkout. Calculate net weight, purity, wastage, making charges, and GST consistently on every bill.',
    screenId: 'billing',
    imageSrc: '/screenshots/Screenshot%202026-11-28%20200347.png',
    imageAlt: 'Smart Billing Interface — Jewellery Billing Software',
    items: [
      {
        icon: Receipt,
        name: 'Smart Jewellery Billing',
        detail:
          'Supports gross weight, stone deductions, net weight, purity-based pricing, making charges, and GST calculation in a single billing flow.',
      },
      {
        icon: Coins,
        name: 'Gold & Silver Rate Management',
        detail:
          'Maintain daily 24K, 22K, 18K gold and silver rates centrally so every counter invoice pulls accurate prevailing metal pricing.',
      },
      {
        icon: FileText,
        name: 'Professional Invoice Generation',
        detail:
          'Produce print-ready GST-compliant invoices displaying itemized metal breakdowns, HUID references, and showroom branding.',
      },
    ],
  },
  {
    eyebrow: '02 — Stock, Customers & Insights',
    title: 'Inventory, Customer Ledgers & Business Reports',
    summary:
      'Keep ornament stock, customer relationships, and daily financial summaries organized in a fast local SQLite workspace.',
    screenId: 'inventory',
    imageSrc: '/screenshots/Screenshot%202026-11-28%20200457.png',
    imageAlt: 'Reports & Historical Search — Jewellery Billing Software',
    items: [
      {
        icon: Gem,
        name: 'Jewellery Item Management',
        detail:
          'Track ornaments by metal category, purity, gross/net weight, stone weight, and hallmark details for rapid counter lookup.',
      },
      {
        icon: Users,
        name: 'Customer Management',
        detail:
          'Store customer profiles, phone records, past invoices, and advance or pending balances with instant search.',
      },
      {
        icon: BarChart3,
        name: 'Business Reports',
        detail:
          'Review daily sales totals, metal-wise movement, and GST tax summaries without exporting to external spreadsheets.',
      },
    ],
  },
  {
    eyebrow: '03 — Licensing & Continuity',
    title: 'Cryptographic Licensing, Backups & Offline Support',
    summary:
      'Engineered to operate reliably without constant internet while protecting your commercial license and encrypted backups.',
    screenId: 'license-checker',
    items: [
      {
        icon: KeyRound,
        name: 'Online License Management',
        detail:
          'Verify commercial licenses with Ed25519 cryptographic signatures and clear validity visibility.',
      },
      {
        icon: Laptop,
        name: 'Device Activation Management',
        detail:
          'Bind licenses to authorized showroom workstations across Windows and Linux deployments.',
      },
      {
        icon: CloudUpload,
        name: 'Encrypted Cloud Backup',
        detail:
          'Back up local business records using authenticated AES-256-GCM encryption before cloud storage.',
      },
      {
        icon: WifiOff,
        name: 'Offline Working Support',
        detail:
          'Continue billing and managing showroom operations offline within a configurable offline grace period.',
      },
    ],
  },
]

export function FeaturesPage() {
  return (
    <>
      <Section className="pb-14 sm:pb-16">
        <Container>
          <div className="max-w-3xl">
            <Badge>Software Capabilities</Badge>
            <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl lg:text-6xl lg:leading-[1.06]">
              Designed for Precision Jewellery Operations.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-text-secondary sm:text-lg">
              Every module in our Jewellery Billing Software is purpose-built by MartTech for
              jewellery billing accuracy, showroom inventory control, and
              dependable offline-first performance.
            </p>
          </div>
        </Container>
      </Section>

      {FEATURE_CHAPTERS.map((chapter, idx) => (
        <Section
          key={chapter.eyebrow}
          surface={idx % 2 === 0 ? 'secondary' : 'primary'}
          bordered
        >
          <Container>
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-6">
                <SectionHeader
                  eyebrow={chapter.eyebrow}
                  title={chapter.title}
                  description={chapter.summary}
                />

                <div className="mt-10 divide-y divide-border-subtle border-y border-border-subtle">
                  {chapter.items.map((item) => {
                    const Icon = item.icon
                    return (
                      <div key={item.name} className="flex gap-4 py-6">
                        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-border-gold/40 bg-bg-card text-gold-light">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="font-display text-2xl font-semibold text-text-primary">
                            {item.name}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="lg:sticky lg:top-28 lg:col-span-6">
                <div className="glass-panel-gold overflow-hidden rounded-sm p-2">
                  <div className="aspect-[16/9] w-full overflow-hidden rounded-sm bg-[#0B0B0B]">
                    {chapter.imageSrc ? (
                      <img
                        src={chapter.imageSrc}
                        alt={chapter.imageAlt ?? chapter.title}
                        className="h-full w-full object-cover object-top"
                        loading="lazy"
                      />
                    ) : (
                      <AppMockupPreview screenId={chapter.screenId} />
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </Section>
      ))}

      <Section bordered>
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 rounded-sm border border-border-gold/40 bg-bg-secondary p-8 sm:flex-row sm:items-center sm:p-10">
            <div>
              <h2 className="font-display text-3xl font-semibold text-text-primary">
                Ready to deploy on Windows or Linux?
              </h2>
              <p className="mt-2 text-sm text-text-secondary">
                Review platform requirements or speak with MartTech for licensing.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button to="/download" variant="primary" size="md">
                View Downloads
              </Button>
              <Button to="/pricing" variant="secondary" size="md">
                View Licensing
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
