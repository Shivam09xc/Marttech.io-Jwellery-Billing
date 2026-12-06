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
