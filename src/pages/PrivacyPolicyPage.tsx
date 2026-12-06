import { CONTACT_CONFIG } from '@/config/contact'
import { Badge } from '@/components/ui/Badge'
import { Container, Section } from '@/components/ui/Section'

const PRIVACY_SECTIONS = [
  {
    title: '1. Information We Collect on This Website',
    body: 'When you submit a contact or demo inquiry form, we collect the details you provide—such as your full name, business or showroom name, email address, phone or WhatsApp number, inquiry subject, and message. We do not collect payment card numbers through this website.',
  },
  {
    title: '2. How We Use Inquiry Information',
    body: 'We use your submitted details solely to respond to your inquiry, issue trial or commercial license keys, provide installation and technical support, and discuss custom software requirements. We never sell, rent, or trade your contact information to third-party marketers.',
  },
  {
    title: '3. Desktop Software & Local-First Data Ownership',
    body: 'Our Jewellery Billing Software is engineered with an offline-first architecture. Your daily invoices, customer ledgers, metal rates, and stock records are stored locally in an SQLite database on your own workstation. If you enable optional cloud backups, backup files are encrypted with AES-256-GCM before leaving your device.',
  },
  {
    title: '4. Cookies & Optional Analytics',
    body: 'We store your cookie consent preference in local browser storage so we remember your choice. Optional analytics scripts (if configured) load only when you choose "Accept All" in the cookie banner. You can change your preference anytime from the Cookie Settings link in the footer.',
  },
  {
    title: '5. Data Retention & Contact',
    body: `Inquiry records are retained only as long as necessary to support your business relationship or comply with applicable obligations. To request access, correction, or deletion of your inquiry details, contact ${CONTACT_CONFIG.businessName} at ${CONTACT_CONFIG.email}.`,
  },
] as const

export function PrivacyPolicyPage() {
  return (
    <>
      <Section className="pb-12 sm:pb-14">
        <Container narrow>
          <Badge>Legal &amp; Privacy</Badge>
          <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 font-mono-tech text-xs uppercase tracking-[0.16em] text-text-muted">
            Effective Date: December 2026 &bull; {CONTACT_CONFIG.businessName}
          </p>
        </Container>
      </Section>

      <Section surface="secondary" bordered>
        <Container narrow>
          <div className="space-y-6">
            {PRIVACY_SECTIONS.map((section) => (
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
