export const CONTACT_CONFIG = {
  businessName: 'MartTech',
  productName: 'Jewellery Billing Software',
  email: 'support@marttech.software',
  /**
   * International format digits only for wa.me link (e.g. '919876543210'),
   * or null if WhatsApp direct link is not yet configured.
   */
  whatsappNumberDisplay: '+91 76970 04542',
  whatsappWaMeDigits: '917697004542',
  supportHours: 'Monday – Saturday, 10:00 AM – 7:00 PM IST',
  responseExpectation: 'Typical response within 1 business day for licensing and technical queries.',
  supportScope: [
    'Commercial licensing & workstation quotes',
    'Windows & Linux installation assistance',
    'License activation & device transfer requests',
    'Encrypted backup & restore guidance',
  ],
} as const
