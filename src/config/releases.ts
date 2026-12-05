export interface PlatformRelease {
  id: 'windows' | 'linux'
  platform: string
  architecture: string
  packageFormat: string
  /**
   * Set to the actual published release URL once available.
   * Keep null until an official release artifact is published.
   */
  downloadUrl: string | null
  sha256: string | null
  installSteps: string[]
  requirements: {
    os: string
    cpu: string
    ram: string
    storage: string
    display: string
  }
}

export interface ReleaseNote {
  version: string
  date: string
  highlights: string[]
}

export const RELEASES_CONFIG = {
  currentVersion: 'v2.4.0',
  releaseDate: 'Configurable Release Date',
  platforms: [
    {
      id: 'windows',
      platform: 'Windows',
      architecture: '64-bit (x64)',
      packageFormat: '.exe / .msi Installer',
      downloadUrl: null,
      sha256: null,
      installSteps: [
        'Download the official Windows installer package once published.',
        'Run the installer and follow the guided setup wizard.',
        'Launch MartTech Jewellery Billing from the Start Menu or Desktop shortcut.',
        'Open License Checker and enter your MartTech license key to activate.',
      ],
      requirements: {
        os: 'Windows 10 or Windows 11 (64-bit)',
        cpu: 'Dual-core 64-bit processor (Intel i3 / AMD Ryzen 3 or higher)',
        ram: '4 GB RAM minimum (8 GB recommended)',
        storage: '500 MB free disk space for application and local SQLite data',
        display: '1366 × 768 minimum (1920 × 1080 recommended)',
      },
    },
    {
      id: 'linux',
      platform: 'Linux',
      architecture: '64-bit (x86_64)',
      packageFormat: '.AppImage / .deb Package',
      downloadUrl: null,
      sha256: null,
      installSteps: [
        'Download the .deb package (Ubuntu/Debian) or portable .AppImage.',
        'For .deb: install via your package manager or `sudo apt install ./bs-jewellers.deb`.',
        'For .AppImage: mark executable (`chmod +x`) and launch directly.',
        'Enter your Ed25519-signed license key to bind the workstation.',
      ],
      requirements: {
        os: 'Ubuntu 22.04+ / Debian 12+ / Fedora 39+ (64-bit)',
        cpu: 'Dual-core 64-bit processor',
        ram: '4 GB RAM minimum (8 GB recommended)',
        storage: '500 MB free disk space for application and local SQLite data',
        display: '1366 × 768 minimum (X11 or Wayland desktop session)',
      },
    },
  ] satisfies PlatformRelease[],
  releaseNotes: [
    {
      version: 'v2.4.0',
      date: 'Current Release',
      highlights: [
        'Ed25519 cryptographic license verification with device-bound activation.',
        'AES-256-GCM encrypted cloud backup and restore workflow.',
        'Configurable offline grace period for uninterrupted counter billing.',
        'Refined GST invoice layout with itemized metal, making, and HUID fields.',
      ],
    },
    {
      version: 'v2.3.0',
      date: 'Previous Release',
      highlights: [
        'Improved Gold & Silver rate management across purity tiers (24K, 22K, 18K).',
        'Local SQLite performance optimizations for large customer and item ledgers.',
        'Cross-platform packaging parity for Windows and Linux.',
      ],
    },
  ] satisfies ReleaseNote[],
} as const
