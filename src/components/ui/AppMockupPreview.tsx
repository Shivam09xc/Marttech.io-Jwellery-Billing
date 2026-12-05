import type { ScreenId } from '@/data/screenshots'

interface AppMockupPreviewProps {
  screenId: ScreenId
  compact?: boolean
}

function WindowChrome({
  title,
  status = 'Offline-First • SQLite',
}: {
  title: string
  status?: string
}) {
  return (
    <div className="flex items-center justify-between border-b border-border-subtle bg-[#0C0C0C] px-4 py-2.5">
      <div className="flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-gold-primary/60" />
        <span className="ml-2 font-mono-tech text-[11px] text-text-secondary">
          MartTech Jewellery Billing — {title}
        </span>
      </div>
      <span className="hidden font-mono-tech text-[10px] uppercase tracking-[0.14em] text-gold-primary/80 sm:inline">
        {status}
      </span>
    </div>
  )
}

export function AppMockupPreview({
  screenId,
  compact = false,
}: AppMockupPreviewProps) {
  const pad = compact ? 'p-3.5 sm:p-4' : 'p-5 sm:p-6'

  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-sm border border-border-subtle bg-[#0E0E0E] text-left select-none">
      {screenId === 'dashboard' && (
        <>
          <WindowChrome title="Showroom Dashboard" status="License Active • Windows/Linux" />
          <div className={`flex flex-1 flex-col gap-4 ${pad}`}>
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-sm border border-border-subtle bg-bg-card p-3">
                <p className="font-mono-tech text-[10px] uppercase tracking-wider text-text-muted">
                  24K Gold / 10g
                </p>
                <p className="mt-1 font-mono-tech text-sm font-medium text-gold-light sm:text-base">
                  ₹76,450
                </p>
              </div>
              <div className="rounded-sm border border-border-subtle bg-bg-card p-3">
                <p className="font-mono-tech text-[10px] uppercase tracking-wider text-text-muted">
                  22K Gold / 10g
                </p>
                <p className="mt-1 font-mono-tech text-sm font-medium text-text-primary sm:text-base">
                  ₹70,120
                </p>
              </div>
              <div className="rounded-sm border border-border-subtle bg-bg-card p-3">
                <p className="font-mono-tech text-[10px] uppercase tracking-wider text-text-muted">
                  Silver / 1kg
                </p>
                <p className="mt-1 font-mono-tech text-sm font-medium text-text-primary sm:text-base">
                  ₹91,800
                </p>
              </div>
            </div>

            <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-12">
              <div className="flex flex-col justify-between rounded-sm border border-border-subtle bg-bg-card p-3.5 sm:col-span-8">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-text-primary">
                    Recent Invoices
                  </span>
                  <span className="font-mono-tech text-[10px] text-gold-primary">
                    GST READY
                  </span>
                </div>
                <div className="mt-3 space-y-2">
                  {[
                    ['INV-2048', '22K Bridal Necklace • 42.60g', '₹3,48,920'],
                    ['INV-2047', '18K Solitaire Ring • 6.15g', '₹84,500'],
                    ['INV-2046', '999 Silver Pooja Set • 280g', '₹28,450'],
                  ].map(([id, desc, amt]) => (
                    <div
                      key={id}
                      className="flex items-center justify-between border-t border-border-subtle pt-2 text-[11px]"
                    >
                      <span className="font-mono-tech text-gold-light">{id}</span>
                      <span className="hidden truncate px-2 text-text-secondary sm:inline">
                        {desc}
                      </span>
                      <span className="font-mono-tech text-text-primary">{amt}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-sm border border-border-gold/50 bg-bg-card p-3.5 sm:col-span-4">
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-wider text-gold-primary">
                    Local Vault
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-text-primary">
                    SQLite + AES-256-GCM
                  </p>
                </div>
                <div className="mt-3 space-y-1.5 border-t border-border-subtle pt-2.5 font-mono-tech text-[10px] text-text-secondary">
                  <div className="flex justify-between">
                    <span>Ed25519</span>
                    <span className="text-gold-light">Verified</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Backup</span>
                    <span className="text-text-primary">Encrypted</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {screenId === 'billing' && (
        <>
          <WindowChrome title="Smart Billing Interface" status="Tax Invoice • 3% GST" />
          <div className={`flex flex-1 flex-col justify-between gap-3 ${pad}`}>
            <div className="grid grid-cols-4 gap-2 rounded-sm border border-border-subtle bg-bg-card p-2.5 font-mono-tech text-[10px] text-text-secondary">
              <div>
                <span className="block text-text-muted">ITEM</span>
                <span className="text-text-primary">22K Gold Bangle</span>
              </div>
              <div>
                <span className="block text-text-muted">NET WT</span>
                <span className="text-text-primary">24.500 g</span>
              </div>
              <div>
                <span className="block text-text-muted">MAKING</span>
                <span className="text-text-primary">10.5%</span>
              </div>
              <div className="text-right">
                <span className="block text-text-muted">LINE TOTAL</span>
                <span className="text-gold-light">₹1,95,460</span>
              </div>
            </div>
            <div className="space-y-1.5 rounded-sm border border-border-subtle bg-bg-card p-3 text-[11px]">
              <div className="flex justify-between text-text-secondary">
                <span>Metal Value (24.500g × ₹7,012)</span>
                <span className="font-mono-tech text-text-primary">₹1,71,794</span>
              </div>
              <div className="flex justify-between text-text-secondary">
                <span>Making &amp; Stone Charges</span>
                <span className="font-mono-tech text-text-primary">₹18,038</span>
              </div>
              <div className="flex justify-between text-text-secondary">
                <span>CGST (1.5%) + SGST (1.5%)</span>
                <span className="font-mono-tech text-text-primary">₹5,695</span>
              </div>
              <div className="flex justify-between border-t border-border-subtle pt-2 font-medium text-gold-light">
                <span>Grand Payable</span>
                <span className="font-mono-tech">₹1,95,527</span>
              </div>
            </div>
          </div>
        </>
      )}

      {screenId === 'customers' && (
        <>
          <WindowChrome title="Customer Management" status="Local CRM Ledger" />
          <div className={`flex flex-1 flex-col gap-2.5 ${pad}`}>
            {[
              ['Aarav Mehta', '98201 •••••', '14 Invoices', 'Cleared'],
              ['Kavita Deshmukh', '97654 •••••', '08 Invoices', 'Advance ₹25,000'],
              ['Rajeshwar Soni', '99112 •••••', '21 Invoices', 'Cleared'],
            ].map(([name, phone, count, status]) => (
              <div
                key={name}
                className="flex items-center justify-between rounded-sm border border-border-subtle bg-bg-card px-3.5 py-2.5 text-xs"
              >
                <div>
                  <p className="font-medium text-text-primary">{name}</p>
                  <p className="font-mono-tech text-[10px] text-text-muted">{phone}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono-tech text-[11px] text-text-secondary">{count}</p>
                  <p className="font-mono-tech text-[10px] text-gold-light">{status}</p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {screenId === 'inventory' && (
        <>
          <WindowChrome title="Inventory Management" status="Hallmark & HUID Ready" />
          <div className={`flex flex-1 flex-col gap-2.5 ${pad}`}>
            <div className="grid grid-cols-4 border-b border-border-subtle pb-2 font-mono-tech text-[10px] uppercase tracking-wider text-text-muted">
              <span>SKU / HUID</span>
              <span>Category</span>
              <span>Purity</span>
              <span className="text-right">Net Wt</span>
            </div>
            {[
              ['MTJ-NK-104', 'Kundan Necklace', '22K 916', '58.420 g'],
              ['MTJ-RG-219', 'Diamond Ring', '18K 750', '5.840 g'],
              ['MTJ-CH-088', 'Gold Chain', '22K 916', '18.200 g'],
            ].map(([sku, cat, purity, wt]) => (
              <div
                key={sku}
                className="grid grid-cols-4 items-center rounded-sm border border-border-subtle bg-bg-card px-3 py-2 text-[11px]"
              >
                <span className="font-mono-tech text-gold-light">{sku}</span>
                <span className="truncate text-text-primary">{cat}</span>
                <span className="font-mono-tech text-text-secondary">{purity}</span>
                <span className="text-right font-mono-tech text-text-primary">{wt}</span>
              </div>
            ))}
          </div>
        </>
      )}

      {screenId === 'invoice' && (
        <>
          <WindowChrome title="Invoice Design" status="A4 / Thermal Print" />
          <div className={`flex flex-1 flex-col justify-between ${pad}`}>
            <div className="rounded-sm border border-border-gold/40 bg-[#141414] p-4">
              <div className="flex items-start justify-between border-b border-border-subtle pb-3">
                <div>
                  <p className="font-display text-lg font-semibold text-gold-light">
                    JEWELLERY SHOWROOM
                  </p>
                  <p className="font-mono-tech text-[10px] text-text-muted">
                    TAX INVOICE • GSTIN VERIFIED
                  </p>
                </div>
                <div className="text-right font-mono-tech text-[10px] text-text-secondary">
                  <p>NO: MTJ/26-27/0412</p>
                  <p>HUID: A9F2K8</p>
                </div>
              </div>
              <div className="mt-3 space-y-1.5 font-mono-tech text-[10px] text-text-secondary">
                <div className="flex justify-between">
                  <span>22K Gold Mangalsutra (18.40g)</span>
                  <span className="text-text-primary">₹1,46,280</span>
                </div>
                <div className="flex justify-between">
                  <span>GST (3% Integrated)</span>
                  <span className="text-text-primary">₹4,388</span>
                </div>
                <div className="flex justify-between border-t border-border-subtle pt-1.5 text-gold-light">
                  <span>TOTAL</span>
                  <span>₹1,50,668</span>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {screenId === 'license-checker' && (
        <>
          <WindowChrome title="License Checker" status="Ed25519 Signature" />
          <div className={`flex flex-1 flex-col justify-between gap-3 ${pad}`}>
            <div className="rounded-sm border border-border-gold/40 bg-bg-card p-3.5">
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-gold-primary">
                  Signature Status
                </span>
                <span className="rounded-sm bg-gold-primary/15 px-2 py-0.5 font-mono-tech text-[10px] text-gold-light">
                  VALID
                </span>
              </div>
              <p className="mt-2 font-mono-tech text-[11px] text-text-primary">
                KEY: MTJ-PRO-••••-8F4A-91C2
              </p>
              <p className="mt-1 font-mono-tech text-[10px] text-text-muted">
                Device Fingerprint: Bound • Offline Grace: 14 Days Configured
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2.5 font-mono-tech text-[10px]">
              <div className="rounded-sm border border-border-subtle bg-bg-card p-2.5">
                <span className="text-text-muted">Algorithm</span>
                <p className="mt-0.5 text-text-primary">Ed25519</p>
              </div>
              <div className="rounded-sm border border-border-subtle bg-bg-card p-2.5">
                <span className="text-text-muted">Storage</span>
                <p className="mt-0.5 text-text-primary">Local SQLite</p>
              </div>
            </div>
          </div>
        </>
      )}

      {screenId === 'admin-license' && (
        <>
          <WindowChrome title="Admin License Manager" status="Device & Cloud Control" />
          <div className={`flex flex-1 flex-col gap-2.5 ${pad}`}>
            {[
              ['WS-COUNTER-01', 'Windows 11 x64', 'Active • Synced'],
              ['WS-COUNTER-02', 'Ubuntu 24.04 LTS', 'Active • Grace OK'],
              ['WS-BACKOFFICE', 'Windows 11 x64', 'Backup Encrypted'],
            ].map(([node, os, state]) => (
              <div
                key={node}
                className="flex items-center justify-between rounded-sm border border-border-subtle bg-bg-card px-3.5 py-2.5 text-[11px]"
              >
                <div>
                  <p className="font-mono-tech text-text-primary">{node}</p>
                  <p className="text-[10px] text-text-muted">{os}</p>
                </div>
                <span className="font-mono-tech text-[10px] text-gold-light">
                  {state}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
