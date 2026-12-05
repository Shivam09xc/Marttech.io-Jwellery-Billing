import http from 'node:http'
import crypto from 'node:crypto'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { InquiryStore } from './db.mjs'
import { SlidingWindowRateLimiter } from './rateLimit.mjs'
import { validateContactPayload, validateDownloadEvent } from './validation.mjs'
import { isSmtpConfigured, sendInquiryEmail } from './mailer.mjs'

try {
  process.loadEnvFile()
} catch {
  // .env is optional; environment variables may be provided by the host
}

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DATA_DIR = path.join(__dirname, 'data')
const ANALYTICS_FILE = path.join(DATA_DIR, 'download-counts.json')
const RELEASES_FILE = path.join(DATA_DIR, 'releases.json')

const PORT = Number(process.env.API_PORT || 8787)
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173'
const CONTACT_WEBHOOK_URL = process.env.CONTACT_WEBHOOK_URL || ''
const ADMIN_API_KEY = (process.env.ADMIN_API_KEY || '').trim()

const inquiryStore = new InquiryStore(DATA_DIR)
const contactLimiter = new SlidingWindowRateLimiter({
  windowMs: 15 * 60 * 1000,
  maxRequests: 5,
})

function sendJson(res, statusCode, payload, extraHeaders = {}) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': CORS_ORIGIN,
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'X-Content-Type-Options': 'nosniff',
    ...extraHeaders,
  })
  res.end(JSON.stringify(payload))
}

async function readJsonBody(req, maxBytes = 32_768) {
  let total = 0
  const chunks = []
  for await (const chunk of req) {
    total += chunk.length
    if (total > maxBytes) {
      throw new Error('PAYLOAD_TOO_LARGE')
    }
    chunks.push(chunk)
  }
  const raw = Buffer.concat(chunks).toString('utf8')
  return raw ? JSON.parse(raw) : {}
}

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for']
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim()
  }
  return req.socket.remoteAddress || 'unknown'
}

function isAdminAuthorized(req) {
  if (!ADMIN_API_KEY) return { ok: false, status: 503, error: 'Admin API is not configured.' }
  const auth = req.headers.authorization || ''
  const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : ''
  if (!token || token.length !== ADMIN_API_KEY.length) {
    return { ok: false, status: 401, error: 'Unauthorized.' }
  }
  const valid = crypto.timingSafeEqual(Buffer.from(token), Buffer.from(ADMIN_API_KEY))
  return valid ? { ok: true } : { ok: false, status: 401, error: 'Unauthorized.' }
}

async function handleContactPost(req, res) {
  const ip = getClientIp(req)
  const limit = contactLimiter.check(ip)
  if (!limit.allowed) {
    return sendJson(
      res,
      429,
      { ok: false, error: 'Too many inquiries. Please try again later.' },
      { 'Retry-After': String(limit.retryAfterSeconds) },
    )
  }

  let body
  try {
    body = await readJsonBody(req)
  } catch (err) {
    const status = err instanceof Error && err.message === 'PAYLOAD_TOO_LARGE' ? 413 : 400
    return sendJson(res, status, { ok: false, error: 'Invalid request body.' })
  }

  const validation = validateContactPayload(body)
  if (!validation.ok) {
    return sendJson(res, 400, {
      ok: false,
      errors: validation.errors,
    })
  }

  const record = {
    id: crypto.randomUUID(),
    receivedAt: new Date().toISOString(),
    ...validation.data,
  }

  const smtpConfigured = isSmtpConfigured()
  inquiryStore.create(record, smtpConfigured ? 'pending' : 'not_configured')

  if (smtpConfigured) {
    sendInquiryEmail(record)
      .then((result) => {
        inquiryStore.updateEmailStatus(record.id, result.sent ? 'sent' : 'not_configured')
      })
      .catch((err) => {
        console.error('[smtp-mailer] email delivery failed:', err)
        inquiryStore.updateEmailStatus(record.id, 'failed')
      })
  }

  if (CONTACT_WEBHOOK_URL) {
    fetch(CONTACT_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
    }).catch((err) => {
      console.error('[contact-webhook] delivery failed:', err)
    })
  }

  return sendJson(res, 201, {
    ok: true,
    id: record.id,
    emailDispatched: smtpConfigured,
    message: 'Inquiry received by MartTech.',
  })
}

async function handleInquiriesGet(req, res, url) {
  const auth = isAdminAuthorized(req)
  if (!auth.ok) return sendJson(res, auth.status, { ok: false, error: auth.error })

  const status = url.searchParams.get('status') || undefined
  const limit = url.searchParams.get('limit') || '50'
  const inquiries = inquiryStore.list({ status, limit })
  return sendJson(res, 200, { ok: true, count: inquiries.length, inquiries })
}

async function handleInquiryPatch(req, res, id) {
  const auth = isAdminAuthorized(req)
  if (!auth.ok) return sendJson(res, auth.status, { ok: false, error: auth.error })

  let body
  try {
    body = await readJsonBody(req, 8192)
  } catch {
    return sendJson(res, 400, { ok: false, error: 'Invalid request body.' })
  }

  const result = inquiryStore.updateStatus(id, {
    status: typeof body.status === 'string' ? body.status : undefined,
    adminNote: typeof body.adminNote === 'string' ? body.adminNote : undefined,
  })

  if (!result.ok) {
    return sendJson(res, result.notFound ? 404 : 400, { ok: false, error: result.error })
  }
  return sendJson(res, 200, { ok: true, inquiry: result.inquiry })
}

async function handleReleasesGet(_req, res) {
  try {
    const raw = await fs.readFile(RELEASES_FILE, 'utf8')
    return sendJson(res, 200, { ok: true, releases: JSON.parse(raw) })
  } catch {
    return sendJson(res, 200, {
      ok: true,
      releases: null,
      message: 'Using frontend release configuration (server/data/releases.json not set).',
    })
  }
}

async function handleDownloadAnalytics(req, res) {
  let body
  try {
    body = await readJsonBody(req, 4096)
  } catch {
    return sendJson(res, 400, { ok: false, error: 'Invalid request body.' })
  }

  const validation = validateDownloadEvent(body)
  if (!validation.ok) {
    return sendJson(res, 400, { ok: false, error: validation.error })
  }

  await fs.mkdir(DATA_DIR, { recursive: true })
  let counts = {}
  try {
    const existing = await fs.readFile(ANALYTICS_FILE, 'utf8')
    counts = JSON.parse(existing)
  } catch {
    counts = {}
  }

  const key = `${validation.data.platform}:${validation.data.version}`
  counts[key] = (counts[key] || 0) + 1
  await fs.writeFile(ANALYTICS_FILE, JSON.stringify(counts, null, 2), 'utf8')

  return sendJson(res, 200, { ok: true })
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`)

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': CORS_ORIGIN,
      'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    })
    return res.end()
  }

  if (req.method === 'GET' && url.pathname === '/') {
    return sendJson(res, 200, {
      ok: true,
      service: 'marttech-web-api',
      frontendDevUrl: 'http://localhost:5173',
      endpoints: [
        '/api/health',
        '/api/contact',
        '/api/inquiries',
        '/api/releases',
        '/api/analytics/download',
      ],
    })
  }

  if (req.method === 'GET' && url.pathname === '/api/health') {
    return sendJson(res, 200, {
      ok: true,
      service: 'marttech-web-api',
      smtpConfigured: isSmtpConfigured(),
    })
  }

  if (req.method === 'POST' && url.pathname === '/api/contact') {
    return handleContactPost(req, res)
  }

  if (req.method === 'GET' && url.pathname === '/api/inquiries') {
    return handleInquiriesGet(req, res, url)
  }

  if (req.method === 'PATCH' && url.pathname.startsWith('/api/inquiries/')) {
    const id = url.pathname.slice('/api/inquiries/'.length).trim()
    if (!id) return sendJson(res, 400, { ok: false, error: 'Missing inquiry ID.' })
    return handleInquiryPatch(req, res, id)
  }

  if (req.method === 'GET' && url.pathname === '/api/releases') {
    return handleReleasesGet(req, res)
  }

  if (req.method === 'POST' && url.pathname === '/api/analytics/download') {
    return handleDownloadAnalytics(req, res)
  }

  return sendJson(res, 404, { ok: false, error: 'Not found' })
})

server.listen(PORT, () => {
  console.log(`[marttech-web-api] listening on http://localhost:${PORT}`)
})
