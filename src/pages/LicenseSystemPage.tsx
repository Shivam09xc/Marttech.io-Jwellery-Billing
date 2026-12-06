import {
  CalendarClock,
  Clock,
  Fingerprint,
  Globe,
  KeyRound,
  ShieldCheck,
} from 'lucide-react'
import { AppMockupPreview } from '@/components/ui/AppMockupPreview'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Container, Section, SectionHeader } from '@/components/ui/Section'
import { Tilt3DCard } from '@/components/ui/Tilt3DCard'

const LICENSE_TOPICS = [
  {
    icon: KeyRound,
    eyebrow: '01 — Cryptographic Keys',
    title: 'How Licenses Work',
    description:
      'Jewellery Billing Software uses Ed25519 asymmetrically signed commercial license keys issued by MartTech. Because verification relies on a public-key signature, the desktop application can confirm license authenticity reliably without exposing signing secrets.',
  },
  {
    icon: Fingerprint,
    eyebrow: '02 — Workstation Binding',
    title: 'How Activation Works',
    description:
      'When you enter your license key inside the built-in License Checker, the application binds the activation to your workstation’s hardware/device identity. This prevents unauthorized duplication while keeping activation straightforward for showroom staff.',
  },
  {
    icon: ShieldCheck,
    eyebrow: '03 — Counter Allocation',
    title: 'Device Limits',
    description:
      'Each license defines an authorized device limit matching your showroom setup—whether a single counter or multiple workstations. If a workstation is replaced or upgraded, MartTech can assist with device deactivation and re-binding.',
  },
  {
    icon: CalendarClock,
    eyebrow: '04 — Continuity',
    title: 'Renewal & Expiration',
    description:
      'Your license validity status is clearly visible inside the application. When a term approaches expiration, you can renew your license key without reinstalling the software or risking any loss to your local SQLite billing and customer records.',
  },
  {
    icon: Globe,
    eyebrow: '05 — Periodic Sync',
    title: 'Online Verification',
    description:
      'When an internet connection is available, the application performs lightweight online license status verification and supports AES-256-GCM encrypted cloud backups in the background.',
  },
  {
    icon: Clock,
    eyebrow: '06 — Offline Resilience',
    title: 'Offline Grace Period',
    description:
      'Internet outages never halt counter billing. Licenses include a configurable offline grace period so your showroom can continue invoicing, printing, and managing inventory offline until connectivity returns.',
  },
] as const

export function LicenseSystemPage() {
  return (
    <>
      <Section className="relative overflow-hidden pb-14 sm:pb-16">
        <div
          aria-hidden="true"
          className="bg-atelier-grid pointer-events-none absolute inset-0 opacity-65"
        />
        <Container className="relative z-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Badge>Licensing Architecture</Badge>
              <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl lg:text-6xl lg:leading-[1.06]">
                Secure Licensing Built for{' '}
                <span className="text-gold-foil italic">Offline Reliability.</span>
              </h1>
              <p className="mt-6 text-base leading-relaxed text-text-secondary sm:text-lg">
                Understand how Jewellery Billing Software balances strong Ed25519 license
                protection with uninterrupted daily showroom operations on
                Windows and Linux.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button to="/pricing" variant="primary" size="md">
                  View Licensing Plans
                </Button>
                <Button to="/contact" variant="secondary" size="md">
                  License Support
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <Tilt3DCard intensity={3.5}>
                <div className="glass-panel-gold rounded-sm p-2.5 sm:p-3">
                  <div className="aspect-[16/10] w-full">
                    <AppMockupPreview screenId="license-checker" />
                  </div>
                </div>
              </Tilt3DCard>
            </div>
          </div>
        </Container>
      </Section>

      <Section surface="secondary" bordered>
        <Container>
          <SectionHeader
            eyebrow="Lifecycle & Controls"
            title="Six Pillars of the License System"
            description="Clear, predictable licensing behavior designed for commercial jewellery businesses."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {LICENSE_TOPICS.map((topic) => {
              const Icon = topic.icon
              return (
                <div
                  key={topic.title}
                  className="glass-panel rounded-sm p-7"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-gold-primary">
                      {topic.eyebrow}
                    </span>
                    <Icon className="h-4 w-4 text-gold-light" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-semibold text-text-primary">
                    {topic.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {topic.description}
                  </p>
                </div>
              )
            })}
          </div>
        </Container>
      </Section>
    </>
  )
}
