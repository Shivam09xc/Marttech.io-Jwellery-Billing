const ALLOWED_TOPICS = new Set([
  'General Inquiry',
  'Product Inquiry',
  'Technical Support',
  'Business Partnership',
  'Other',
])

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function cleanString(value, maxLength) {
  if (typeof value !== 'string') return ''
  return value.trim().slice(0, maxLength)
}

export function validateContactPayload(body) {
  if (!body || typeof body !== 'object') {
    return { ok: false, errors: { _form: 'Invalid JSON request body.' } }
  }

  // Honeypot spam check: real users never populate this hidden field
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return { ok: false, isSpam: true, errors: { _form: 'Submission rejected.' } }
  }

  // Timing check: reject automated instant submissions (< 1.5s after page render)
  if (typeof body.formLoadedAt === 'number') {
    const elapsedMs = Date.now() - body.formLoadedAt
    if (elapsedMs >= 0 && elapsedMs < 1500) {
      return { ok: false, isSpam: true, errors: { _form: 'Please wait a moment before submitting.' } }
    }
  }

  const name = cleanString(body.name, 100)
  const businessName = cleanString(body.businessName, 120)
  const email = cleanString(body.email, 160)
  const phone = cleanString(body.phone, 30)
  const topic = cleanString(body.topic, 80)
  const message = cleanString(body.message, 2000)

  const errors = {}

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).'
  }
  if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!ALLOWED_TOPICS.has(topic)) {
    errors.topic = 'Please select a valid inquiry topic.'
  }
  if (message.length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.'
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors }
  }

  return {
    ok: true,
    data: {
      name,
      businessName,
      email,
      phone,
      topic,
      message,
    },
  }
}

export function validateDownloadEvent(body) {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Invalid payload.' }
  }

  const platform = body.platform === 'windows' || body.platform === 'linux' ? body.platform : null
  const version = cleanString(body.version, 32)

  if (!platform || !version) {
    return { ok: false, error: 'Valid platform (windows | linux) and version are required.' }
  }

  return { ok: true, data: { platform, version } }
}
