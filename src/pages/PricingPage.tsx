import { Check, Info } from 'lucide-react'
import { PRICING_CONFIG } from '@/config/pricing'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Container, Section, SectionHeader } from '@/components/ui/Section'
import { Tilt3DCard } from '@/components/ui/Tilt3DCard'

export function PricingPage() {
  return (
    <>
      <Section className="pb-14 sm:pb-16">
        <Container>
          <div className="max-w-3xl">
            <Badge>Commercial Licensing</Badge>
            <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl lg:text-6xl lg:leading-[1.06]">
              Straightforward Licensing for Every Showroom.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-text-secondary sm:text-lg">
              Choose a deployment structure aligned with your counter count and
              workstation requirements on Windows or Linux.
            </p>
          </div>

          {PRICING_CONFIG.isPlaceholderPricing && (
            <div className="mt-10 flex items-start gap-3 rounded-sm border border-border-gold/40 bg-bg-secondary px-5 py-4 text-sm text-text-secondary">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-gold-primary"
                aria-hidden="true"
              />
              <p>{PRICING_CONFIG.notice}</p>
            </div>
          )}
        </Container>
      </Section>

      <Section surface="secondary" bordered>
        <Container>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PRICING_CONFIG.tiers.map((tier) => (
              <Tilt3DCard key={tier.id} intensity={4}>
                <div
                  className={`flex h-full flex-col justify-between rounded-sm p-7 sm:p-8 ${
                    tier.highlighted
                      ? 'glass-panel-gold shadow-[0_0_50px_-24px_rgba(212,175,55,0.28)]'
                      : 'glass-panel'
                  }`}
                >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-3xl font-semibold text-text-primary">
                      {tier.name}
                    </h2>
                    {tier.highlighted && <Badge>Recommended</Badge>}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {tier.tagline}
                  </p>

                  <div className="mt-7 border-y border-border-subtle py-6">
                    <div className="font-display text-4xl font-semibold text-gold-light">
                      {tier.pricePlaceholder}
                    </div>
                    <p className="mt-1.5 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-text-muted">
                      {tier.billingCyclePlaceholder}
                    </p>
                    <p className="mt-3 font-mono-tech text-xs text-text-secondary">
                      {tier.deviceScope}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-text-secondary"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-gold-primary"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4">
                  <Button
                    to="/contact"
                    variant={tier.highlighted ? 'primary' : 'secondary'}
                    size="lg"
                    className="w-full"
                  >
                    {tier.ctaLabel}
                  </Button>
                </div>
              </div>
              </Tilt3DCard>
            ))}
          </div>
        </Container>
      </Section>

      <Section bordered>
        <Container narrow>
          <SectionHeader
            eyebrow="Licensing Notes"
            title="How Commercial Activation Works"
            description="Every license key is cryptographically signed using Ed25519 and bound to authorized showroom workstations."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="rounded-sm border border-border-subtle bg-bg-card p-6">
              <h3 className="font-display text-2xl font-semibold text-text-primary">
                Local Data Ownership
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                Your billing, customer, and inventory database stays locally on
                your machine in SQLite—never locked behind a browser-only cloud
                session.
              </p>
            </div>
            <div className="rounded-sm border border-border-subtle bg-bg-card p-6">
              <h3 className="font-display text-2xl font-semibold text-text-primary">
                Transparent Terms
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                Device limits, offline grace periods, and renewal schedules are
                configured clearly per license. Visit the License System page for
                full technical details.
              </p>
            </div>
          </div>

          <div className="mt-8">
            <Button to="/license" variant="ghost" size="sm">
              Read License System Details &rarr;
            </Button>
          </div>
        </Container>
      </Section>
    </>
  )
}
