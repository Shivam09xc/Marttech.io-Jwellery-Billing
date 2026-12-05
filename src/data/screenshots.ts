export type ScreenId =
  | 'dashboard'
  | 'billing'
  | 'customers'
  | 'rates'
  | 'invoice'
  | 'reports'
  | 'old-jewellery'
  | 'quotations'
  | 'inventory'
  | 'license-checker'
  | 'admin-license'

export interface SoftwareScreen {
  id: ScreenId
  title: string
  category: string
  caption: string
  imageSrc?: string
}

export const SOFTWARE_SCREENS: SoftwareScreen[] = [
  {
    id: 'dashboard',
    title: 'Smart Daily Dashboard',
    category: 'Overview',
    caption:
      'Unified showroom command center displaying daily sales, payments, outstanding balances, sales trends, and SQLite connection status.',
    imageSrc: '/screenshots/Screenshot%202026-11-28%20200327.png',
  },
  {
    id: 'billing',
    title: 'Billing Interface (New Bill)',
    category: 'Point of Sale',
    caption:
      'Fast jewellery billing with customer lookup, metal purity, gross/stone/net weight, making charges, old jewellery exchange, and live GST summary.',
    imageSrc: '/screenshots/Screenshot%202026-11-28%20200347.png',
  },
  {
    id: 'customers',
    title: 'Customers & Khata Ledger',
    category: 'CRM & Accounts',
    caption:
      'Manage customer profiles, WhatsApp (+91) opt-in numbers, khata balances, and one-click Excel exports.',
    imageSrc: '/screenshots/Screenshot%202026-11-28%20200421.png',
  },
  {
    id: 'rates',
    title: 'Daily Metal Rates',
    category: 'Rate Management',
    caption:
      'Update daily 24K, 22K, 20K, 18K gold and 999 silver counter rates per 10g with automatic per-gram and per-mg calculation.',
    imageSrc: '/screenshots/Screenshot%202026-11-28%20200501.png',
  },
  {
    id: 'invoice',
    title: 'Invoice Design & PDF Viewer',
    category: 'Documents',
    caption:
      'Built-in A4 and 80mm thermal tax invoice PDF viewer with itemized HSN, gross/net weight, making charges, and exchange credit.',
    imageSrc: '/screenshots/Screenshot%202026-11-28%20200450.png',
  },
  {
    id: 'reports',
    title: 'Reports & Historical Search',
    category: 'Analytics & Export',
    caption:
      'Search daily, monthly, and yearly sales, purchases, and customer ledgers with one-click Excel (.xlsx), PDF, and print exports.',
    imageSrc: '/screenshots/Screenshot%202026-11-28%20200457.png',
  },
  {
    id: 'old-jewellery',
    title: 'Old Jewellery & Exchange Vouchers',
    category: 'Exchange',
    caption:
      'Record direct old gold/silver purchases and linked exchange vouchers with net weight and settlement tracking.',
    imageSrc: '/screenshots/Screenshot%202026-11-28%20200414.png',
  },
  {
    id: 'quotations',
    title: 'Quotations Management',
    category: 'Estimates',
    caption:
      'Create and track customer estimates excluded from sales, GST, and khata until converted into a final bill.',
    imageSrc: '/screenshots/Screenshot%202026-11-28%20200358.png',
  },
]
