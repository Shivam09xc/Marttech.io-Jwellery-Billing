import { CONTACT_CONFIG } from '@/config/contact'
import { Badge } from '@/components/ui/Badge'
import { Container, Section } from '@/components/ui/Section'

const TERMS_SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    body: `By accessing this website or requesting software, demos, or custom development services from ${CONTACT_CONFIG.businessName}, you agree to these Terms & Conditions.`,
  },
  {
    title: '2. Software Licensing & Device Limits',
    body: 'Commercial licenses for MartTech Jewellery Billing Software are granted per authorized workstation count as specified in your license agreement. Licenses use Ed25519 signature verification and device-bound activation. Unauthorized copying, reverse engineering, or redistribution of license keys or installers is prohibited.',
  },
  {
    title: '3. Offline Grace Period & Renewals',
    body: 'Your local SQLite business database remains accessible on your workstation. Periodic online verification and configurable offline grace periods ensure uninterrupted daily billing. Renewing a license extends activation validity without affecting your local records.',
  },
  {
    title: '4. Custom Software Engagements',
    body: 'Custom management software projects built by MartTech are governed by mutually agreed project scopes, milestones, and delivery timelines.',
  },
  {
    title: '5. Support & Availability',
    body: `Technical and licensing support is available during ${CONTACT_CONFIG.supportHours}. Inquiries submitted via the Contact or Demo forms are typically answered within one business day.`,
  },
  {
    title: '6. Intellectual Property & Liability',
    body: `All MartTech branding, website content, and software code remain the intellectual property of ${CONTACT_CONFIG.businessName}. We recommend maintaining regular local or encrypted cloud backups of your showroom database. To the maximum extent permitted by law, ${CONTACT_CONFIG.businessName} is not liable for indirect or consequential business losses.`,
  },
] as const

export function TermsPage() {
  return (
    <>
      <Section className="pb-12 sm:pb-14">
        <Container narrow>
          <Badge>Legal Terms</Badge>
          <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-4 font-mono-tech text-xs uppercase tracking-[0.16em] text-text-muted">
            Effective Date: December 2026 &bull; {CONTACT_CONFIG.businessName}
          </p>
        </Container>
      </Section>

      <Section surface="secondary" bordered>
        <Container narrow>
          <div className="space-y-6">
            {TERMS_SECTIONS.map((section) => (
              <article
                key={section.title}
                className="glass-panel rounded-sm p-6 sm:p-8"
              >
                <h2 className="font-display text-2xl font-semibold text-gold-light">
                  {section.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
                  {section.body}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </Section>
    </>
  )
}
