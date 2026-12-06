import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { trackPageView } from '@/services/analytics'

interface RouteSeo {
  title: string
  description: string
}

const ROUTE_SEO: Record<string, RouteSeo> = {
  '/': {
    title: 'MartTech — Jewellery Billing & Shop Management Software',
    description:
      'Modern Jewellery Business. Smarter Management. Offline-first desktop jewellery billing, GST invoicing, inventory, and Ed25519 licensing by MartTech.',
  },
  '/features': {
    title: 'Features — Jewellery Billing Software | MartTech',
    description:
      'Explore Smart Jewellery Billing, Gold & Silver Rate Management, Customer Ledgers, Item Inventory, GST Invoices, Business Reports, and AES-256-GCM Backups.',
  },
  '/pricing': {
    title: 'Licensing & Pricing — Jewellery Billing Software | MartTech',
    description:
      'Commercial desktop licensing starting at ₹3,999 for Single Counter and ₹6,999 for Showroom Standard on Windows and Linux.',
  },
  '/demo': {
    title: 'Demo — Jewellery Billing Software | MartTech',
    description:
      'Request a full-feature trial license of MartTech Jewellery Billing Software for your Windows or Linux showroom workstation.',
  },
  '/license': {
    title: 'License System Architecture — Jewellery Billing Software | MartTech',
    description:
      'Learn how Ed25519 license verification, device-bound activation, device limits, and configurable offline grace periods protect your showroom.',
  },
  '/custom-software': {
    title: 'Custom Management Software Development — MartTech',
    description:
      'Bespoke desktop and web management software engineered by MartTech for billing, inventory, and specialized business workflows.',
  },
  '/about': {
    title: 'About MartTech — Jewellery Billing & Custom Software',
    description:
      'Discover MartTech’s engineering vision behind our Jewellery Billing Software: local-first SQLite performance, cryptographic security, and Windows/Linux parity.',
  },
  '/contact': {
    title: 'Contact & Support — MartTech',
    description:
      'Contact MartTech for commercial licensing inquiries, product walkthroughs, WhatsApp support, and installation assistance.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy — MartTech',
    description:
      'Learn how MartTech handles contact inquiries, local-first desktop SQLite data, and cookie preferences.',
  },
  '/terms': {
    title: 'Terms & Conditions — MartTech',
    description:
      'Terms and conditions governing MartTech website use, Jewellery Billing Software licensing, and custom software services.',
  },
}

const DEFAULT_SEO: RouteSeo = {
  title: 'Page Not Found — MartTech',
  description: 'The requested page could not be found on MartTech.',
}

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attribute, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export function SeoHead() {
  const { pathname } = useLocation()

  useEffect(() => {
    const meta = ROUTE_SEO[pathname] ?? DEFAULT_SEO
    document.title = meta.title
    setMetaTag('meta[name="description"]', 'name', 'description', meta.description)
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title)
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description)
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', 'website')
    trackPageView(pathname)
  }, [pathname])

  return null
}
