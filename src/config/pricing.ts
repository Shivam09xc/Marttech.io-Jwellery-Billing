export interface PricingTier {
  id: string
  name: string
  tagline: string
  /**
   * Editable placeholder price label until commercial pricing is finalized.
   * Replace with final currency/amount when ready.
   */
  pricePlaceholder: string
  billingCyclePlaceholder: string
  deviceScope: string
  highlighted?: boolean
  features: string[]
  ctaLabel: string
}

export const PRICING_CONFIG = {
  isPlaceholderPricing: false,
  notice:
    'Published licensing rates for Single Counter (₹3,999) and Showroom Standard (₹6,999). Multi-Branch deployments are quoted per showroom footprint.',
  tiers: [
    {
      id: 'single-counter',
      name: 'Single Counter',
      tagline: 'For independent jewellery boutiques operating one billing desk.',
      pricePlaceholder: '₹3,999',
      billingCyclePlaceholder: 'Standard Commercial License',
      deviceScope: 'Single Workstation (Windows or Linux)',
      features: [
        'Smart Jewellery Billing & GST Invoicing',
        'Gold & Silver Rate Management',
        'Customer & Jewellery Item Management',
        'Local SQLite Database (Offline-First)',
        'Ed25519 Device-Bound License',
      ],
      ctaLabel: 'Request Quote',
    },
    {
      id: 'showroom-pro',
      name: 'Showroom Standard',
      tagline: 'For growing showrooms requiring multi-counter coordination and encrypted backups.',
      pricePlaceholder: '₹6,999',
      billingCyclePlaceholder: 'Standard Commercial License',
      deviceScope: 'Configurable Device Limit',
      highlighted: true,
      features: [
        'Everything in Single Counter',
        'Device Activation Management',
        'AES-256-GCM Encrypted Cloud Backup',
        'Configurable Offline Grace Period',
        'Business Reports & Ledger Exports',
      ],
      ctaLabel: 'Contact Sales',
    },
    {
      id: 'enterprise',
      name: 'Multi-Branch',
      tagline: 'For established jewellery houses with multiple counters or branches.',
      pricePlaceholder: 'Custom',
      billingCyclePlaceholder: 'Tailored Commercial Agreement',
      deviceScope: 'Multi-Workstation Deployment',
      features: [
        'Everything in Showroom Standard',
        'Centralized Admin License Oversight',
        'Onboarding & Workstation Setup Assistance',
        'Priority Technical Support Channel',
        'Custom Invoice Template Alignment',
      ],
      ctaLabel: 'Discuss Deployment',
    },
  ] satisfies PricingTier[],
} as const
