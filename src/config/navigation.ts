export interface NavItem {
  label: string
  to: string
  description?: string
}

export const PRIMARY_NAV: NavItem[] = [
  { label: 'Overview', to: '/' },
  { label: 'Features', to: '/features' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Demo', to: '/demo' },
  { label: 'License', to: '/license' },
  { label: 'Custom Software', to: '/custom-software' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export interface FooterColumn {
  heading: string
  links: NavItem[]
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: 'Software',
    links: [
      { label: 'Overview', to: '/' },
      { label: 'Capabilities', to: '/features' },
      { label: 'Licensing & Pricing', to: '/pricing' },
      { label: 'Demo', to: '/demo' },
      { label: 'License System', to: '/license' },
    ],
  },
  {
    heading: 'Platforms',
    links: [
      { label: 'Windows & Linux', to: '/features' },
      { label: 'Security Architecture', to: '/license' },
      { label: 'Custom Engineering', to: '/custom-software' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'Custom Software', to: '/custom-software' },
      { label: 'About MartTech', to: '/about' },
      { label: 'Contact Sales', to: '/contact' },
      { label: 'Support Desk', to: '/contact#support' },
    ],
  },
]
