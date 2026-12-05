import { RELEASES_CONFIG, type PlatformRelease, type ReleaseNote } from '@/config/releases'

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') || ''

export interface ContactInquiryInput {
  name: string
  businessName: string
  email: string
  phone: string
  topic: string
  message: string
  website: string
  formLoadedAt: number
}

export interface ContactInquiryResult {
  ok: boolean
  id?: string
  emailDispatched?: boolean
  message?: string
  errors?: Record<string, string>
  networkUnavailable?: boolean
}

export async function submitContactInquiry(
  payload: ContactInquiryInput,
): Promise<ContactInquiryResult> {
  try {
    const response = await fetch(`${API_BASE}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    const data = (await response.json().catch(() => ({}))) as {
      ok?: boolean
      id?: string
      emailDispatched?: boolean
      message?: string
      error?: string
      errors?: Record<string, string>
    }

    if (!response.ok) {
      return {
        ok: false,
        errors: data.errors ?? { _form: data.error || 'Unable to submit inquiry.' },
      }
    }

    return {
      ok: true,
      id: data.id,
      emailDispatched: data.emailDispatched,
      message: data.message,
    }
  } catch {
    return {
      ok: false,
      networkUnavailable: true,
      errors: {
        _form: 'Backend API is currently unreachable. Please use the direct email option below.',
      },
    }
  }
}

export interface ReleasesManifest {
  currentVersion: string
  releaseDate: string
  platforms: PlatformRelease[]
  releaseNotes: ReleaseNote[]
}

export async function fetchLatestReleases(): Promise<ReleasesManifest> {
  try {
    const response = await fetch(`${API_BASE}/api/releases`)
    if (!response.ok) return RELEASES_CONFIG as unknown as ReleasesManifest
    const json = (await response.json()) as { ok?: boolean; releases?: ReleasesManifest }
    if (json.ok && json.releases) {
      return json.releases
    }
    return RELEASES_CONFIG as unknown as ReleasesManifest
  } catch {
    return RELEASES_CONFIG as unknown as ReleasesManifest
  }
}

export function trackDownloadEvent(platform: 'windows' | 'linux', version: string): void {
  try {
    void fetch(`${API_BASE}/api/analytics/download`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ platform, version }),
      keepalive: true,
    })
  } catch {
    // Non-blocking analytics call; never interrupt user download flow
  }
}
