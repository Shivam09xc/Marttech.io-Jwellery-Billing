import { Suspense, lazy, useRef } from 'react'
import { Clock, Database, Fingerprint, Lock, ShieldCheck } from 'lucide-react'
import { useScrollReveal } from '@/lib/useScrollReveal'
import { Container, Section } from '@/components/ui/Section'
import { Tilt3DCard } from '@/components/ui/Tilt3DCard'

const SecurityVaultScene = lazy(() =>
  import('@/components/3d/SecurityVaultScene').then((m) => ({
    default: m.SecurityVaultScene,
  })),
)

const SECURITY_SPECS = [
  {
    icon: ShieldCheck,
    spec: 'Ed25519',
    title: 'Ed25519 License Verification',
    description:
      'Licenses are cryptographically signed and verified using Ed25519 asymmetric signatures to prevent tampering or unauthorized key generation.',
  },
  {
    icon: Fingerprint,
    spec: 'DEVICE-BOUND',
    title: 'Device-Bound Activation',
    description:
      'Each activation is bound to the authorized showroom workstation, giving business owners clear control over active installations.',
  },
  {
    icon: Database,
    spec: 'SQLITE LOCAL',
    title: 'Local SQLite Database',
    description:
      'Customer records, inventory items, and billing ledgers are stored locally in an embedded SQLite database for fast, dependable offline access.',
  },
  {
    icon: Lock,
    spec: 'AES-256-GCM',
    title: 'AES-256-GCM Encrypted Cloud Backups',
    description:
      'Cloud backups are encrypted with authenticated AES-256-GCM encryption before leaving your machine so sensitive business data stays protected.',
  },
  {
    icon: Clock,
    spec: 'GRACE PERIOD',
    title: 'Configurable Offline Grace Period',
    description:
      'Workstations continue operating smoothly during temporary internet outages within a configurable offline verification window.',
  },
] as const

export function SecuritySection() {
  const securityRef = useRef<HTMLDivElement>(null)
  useScrollReveal(securityRef, { stagger: 0.08 })

  return (
    <Section id="security" surface="secondary" bordered>
      <Container>
        <div
          ref={securityRef}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16"
        >
          <div data-reveal className="lg:col-span-5">
            <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-gold-primary">
              Security &amp; Data Integrity
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl lg:text-5xl lg:leading-[1.08]">
              Cryptographic Licensing. Local-First Control.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-text-secondary">
              Jewellery billing software handles high-value inventory and
              sensitive customer records. Our Jewellery Billing Software is
              engineered with verifiable cryptographic licensing and
              authenticated backup encryption.
            </p>

            {/* Interactive 3D Cryptographic Gold Vault Core */}
            <div className="glass-panel-gold relative mt-8 h-[240px] w-full overflow-hidden rounded-sm">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-30 blur-[60px]"
                style={{
                  background:
                    'radial-gradient(circle at 50% 50%, rgba(212,175,55,0.4), transparent 70%)',
                }}
              />
              <Suspense fallback={null}>
                <SecurityVaultScene />
              </Suspense>
              <span className="absolute bottom-3 left-4 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-gold-light/80">
                Ed25519 + AES-256-GCM Core
              </span>
            </div>

            <div className="glass-panel-gold mt-4 rounded-sm p-5 font-mono-tech text-xs">
              <div className="flex items-center justify-between border-b border-border-subtle pb-3 text-[10px] uppercase tracking-[0.18em] text-gold-primary">
                <span>Architecture Summary</span>
                <span>Verified Spec</span>
              </div>
              <dl className="mt-4 space-y-2.5 text-[11px]">
                <div className="flex justify-between gap-4">
                  <dt className="text-text-muted">Signature Scheme</dt>
                  <dd className="text-text-primary">Ed25519</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-text-muted">Activation Model</dt>
                  <dd className="text-text-primary">Device-Bound</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-text-muted">Primary Datastore</dt>
                  <dd className="text-text-primary">Local SQLite</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-text-muted">Backup Cipher</dt>
                  <dd className="text-gold-light">AES-256-GCM</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-text-muted">Offline Continuity</dt>
                  <dd className="text-text-primary">Configurable Grace</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-7">
            {SECURITY_SPECS.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} data-reveal>
                  <Tilt3DCard intensity={3.5}>
                  <div className="glass-panel flex flex-col gap-4 rounded-sm p-6 sm:flex-row sm:items-start">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-border-gold/40 bg-bg-secondary text-gold-light">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-2xl font-semibold text-text-primary">
                          {item.title}
                        </h3>
                        <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-gold-primary">
                          {item.spec}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-text-secondary">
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
