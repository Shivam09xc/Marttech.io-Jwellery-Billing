/**
 * Public-safe integration contract for the separate `license-server` backend.
 *
 * IMPORTANT SECURITY BOUNDARIES:
 * - Never store private signing keys, admin tokens, or internal server credentials here.
 * - Never duplicate Ed25519 license generation, verification, or activation logic in the website.
 * - Configure `VITE_LICENSE_SERVER_URL` only if exposing a public read-only health/status endpoint.
 */

const LICENSE_SERVER_BASE =
  (import.meta.env.VITE_LICENSE_SERVER_URL as string | undefined)?.replace(/\/$/, '') || null

export interface PublicLicenseServerStatus {
  configured: boolean
  reachable: boolean
  checkedAt: string
}

export interface LicenseServerAdapter {
  isConfigured(): boolean
  checkPublicHealth(): Promise<PublicLicenseServerStatus>
}

export const licenseServerAdapter: LicenseServerAdapter = {
  isConfigured() {
    return Boolean(LICENSE_SERVER_BASE)
  },

  async checkPublicHealth(): Promise<PublicLicenseServerStatus> {
    const checkedAt = new Date().toISOString()
    if (!LICENSE_SERVER_BASE) {
      return { configured: false, reachable: false, checkedAt }
    }

    try {
      const response = await fetch(`${LICENSE_SERVER_BASE}/health`, {
        method: 'GET',
        headers: { Accept: 'application/json' },
      })
      return {
        configured: true,
        reachable: response.ok,
        checkedAt,
      }
    } catch {
      return {
        configured: true,
        reachable: false,
        checkedAt,
      }
    }
  },
}
