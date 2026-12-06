import nodemailer from 'nodemailer'

let cachedTransporter = null

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function getSmtpConfig() {
  const host = (process.env.SMTP_HOST || '').trim()
  const port = Number(process.env.SMTP_PORT || 587)
  const secure = process.env.SMTP_SECURE === 'true' || port === 465
  const user = (process.env.SMTP_USER || '').trim()
  const pass = (process.env.SMTP_PASS || '').trim()
  const to = (process.env.CONTACT_RECIPIENT_EMAIL || 'marttechioo@gmail.com').trim()
  const sendCustomerAck = process.env.SEND_CUSTOMER_ACK !== 'false'

  if (!host || !user || !pass || !to) {
    return null
  }

  return { host, port, secure, user, pass, to, sendCustomerAck }
}

function getTransporter(config) {
  if (!cachedTransporter) {
    cachedTransporter = nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.secure,
      auth: {
        user: config.user,
        pass: config.pass,
      },
    })
  }
  return cachedTransporter
}

export function isSmtpConfigured() {
  return Boolean(getSmtpConfig())
}

export async function sendInquiryEmail(record) {
  const config = getSmtpConfig()
  if (!config) {
    return { sent: false, reason: 'SMTP_NOT_CONFIGURED' }
  }

  const transporter = getTransporter(config)
  const senderLabel = record.businessName
    ? `${record.name} (${record.businessName})`
    : record.name

  const text = [
    `New Inquiry from MartTech Website`,
    `Reference ID: ${record.id}`,
    `Received At: ${record.receivedAt}`,
    ``,
    `Name: ${record.name}`,
    `Showroom / Business: ${record.businessName || '—'}`,
    `Email: ${record.email}`,
    `Phone / WhatsApp: ${record.phone || '—'}`,
    `Topic: ${record.topic}`,
    ``,
    `Message:`,
    record.message,
  ].join('\n')

  const html = `
    <div style="background:#090909;color:#F5F5F5;font-family:Arial,sans-serif;padding:24px;border:1px solid #2A2416;">
      <p style="color:#D4AF37;font-size:12px;letter-spacing:2px;text-transform:uppercase;margin:0 0 8px;">MartTech — New Customer Inquiry</p>
      <h2 style="margin:0 0 16px;font-size:20px;color:#F3D98B;">${escapeHtml(record.topic)}</h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:16px;">
        <tr><td style="padding:6px 0;color:#A1A1AA;width:160px;">Reference ID</td><td style="padding:6px 0;font-family:monospace;">${escapeHtml(record.id)}</td></tr>
        <tr><td style="padding:6px 0;color:#A1A1AA;">Name</td><td style="padding:6px 0;">${escapeHtml(record.name)}</td></tr>
        <tr><td style="padding:6px 0;color:#A1A1AA;">Business</td><td style="padding:6px 0;">${escapeHtml(record.businessName || '—')}</td></tr>
        <tr><td style="padding:6px 0;color:#A1A1AA;">Email</td><td style="padding:6px 0;"><a href="mailto:${escapeHtml(record.email)}" style="color:#F3D98B;">${escapeHtml(record.email)}</a></td></tr>
        <tr><td style="padding:6px 0;color:#A1A1AA;">Phone / WhatsApp</td><td style="padding:6px 0;">${escapeHtml(record.phone || '—')}</td></tr>
      </table>
      <div style="background:#141414;border:1px solid #262626;padding:16px;white-space:pre-wrap;line-height:1.5;">${escapeHtml(record.message)}</div>
    </div>
  `

  await transporter.sendMail({
    from: `"MartTech Website" <${config.user}>`,
    to: config.to,
    replyTo: record.email,
    subject: `[MartTech Inquiry] ${record.topic} — ${senderLabel}`,
    text,
    html,
  })

  if (config.sendCustomerAck) {
    const ackText = [
      `Hello ${record.name},`,
      ``,
      `Thank you for contacting MartTech. We have received your inquiry regarding "${record.topic}".`,
      `Reference ID: ${record.id}`,
      ``,
      `Our team typically responds within 1 business day (Monday – Saturday, 10:00 AM – 7:00 PM IST).`,
      ``,
      `Regards,`,
      `MartTech Support`,
    ].join('\n')

    await transporter.sendMail({
      from: `"MartTech Support" <${config.user}>`,
      to: record.email,
      replyTo: config.to,
      subject: `We received your inquiry — MartTech (Ref: ${record.id.slice(0, 8)})`,
      text: ackText,
    }).catch((err) => {
      console.error('[smtp-mailer] customer auto-reply failed:', err)
    })
  }

  return { sent: true, to: config.to }
}
