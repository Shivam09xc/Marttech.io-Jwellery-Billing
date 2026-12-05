import fs from 'node:fs'
import path from 'node:path'
import { DatabaseSync } from 'node:sqlite'

const ALLOWED_STATUSES = new Set(['new', 'in_progress', 'resolved'])

export class InquiryStore {
  #db

  constructor(dataDir) {
    fs.mkdirSync(dataDir, { recursive: true })
    const dbPath = path.join(dataDir, 'inquiries.db')
    this.#db = new DatabaseSync(dbPath)
    this.#initSchema()
    this.#migrateLegacyJsonl(path.join(dataDir, 'inquiries.jsonl'))
  }

  #initSchema() {
    this.#db.exec(`
      CREATE TABLE IF NOT EXISTS inquiries (
        id TEXT PRIMARY KEY,
        received_at TEXT NOT NULL,
        name TEXT NOT NULL,
        business_name TEXT NOT NULL DEFAULT '',
        email TEXT NOT NULL,
        phone TEXT NOT NULL DEFAULT '',
        topic TEXT NOT NULL,
        message TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'new',
        email_status TEXT NOT NULL DEFAULT 'not_configured',
        admin_note TEXT NOT NULL DEFAULT ''
      );
      CREATE INDEX IF NOT EXISTS idx_inquiries_received_at ON inquiries(received_at DESC);
      CREATE INDEX IF NOT EXISTS idx_inquiries_status ON inquiries(status);
    `)
  }

  #migrateLegacyJsonl(jsonlPath) {
    if (!fs.existsSync(jsonlPath)) return
    try {
      const content = fs.readFileSync(jsonlPath, 'utf8')
      const lines = content.split('\n').map((l) => l.trim()).filter(Boolean)
      const insert = this.#db.prepare(`
        INSERT OR IGNORE INTO inquiries (
          id, received_at, name, business_name, email, phone, topic, message, status, email_status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'new', 'migrated')
      `)
      for (const line of lines) {
        try {
          const item = JSON.parse(line)
          if (item?.id && item?.email && item?.message) {
            insert.run(
              String(item.id),
              String(item.receivedAt || new Date().toISOString()),
              String(item.name || ''),
              String(item.businessName || ''),
              String(item.email),
              String(item.phone || ''),
              String(item.topic || 'General Question'),
              String(item.message),
            )
          }
        } catch {
          // Skip malformed legacy lines
        }
      }
    } catch {
      // Non-fatal if legacy file cannot be read
    }
  }

  create(record, emailStatus = 'not_configured') {
    const stmt = this.#db.prepare(`
      INSERT INTO inquiries (
        id, received_at, name, business_name, email, phone, topic, message, status, email_status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'new', ?)
    `)
    stmt.run(
      record.id,
      record.receivedAt,
      record.name,
      record.businessName,
      record.email,
      record.phone,
      record.topic,
      record.message,
      emailStatus,
    )
  }

  updateEmailStatus(id, emailStatus) {
    const stmt = this.#db.prepare(`UPDATE inquiries SET email_status = ? WHERE id = ?`)
    stmt.run(emailStatus, id)
  }

  list({ status, limit = 50 } = {}) {
    const safeLimit = Math.min(Math.max(Number(limit) || 50, 1), 200)
    if (status && ALLOWED_STATUSES.has(status)) {
      return this.#db
        .prepare(`SELECT * FROM inquiries WHERE status = ? ORDER BY received_at DESC LIMIT ?`)
        .all(status, safeLimit)
    }
    return this.#db
      .prepare(`SELECT * FROM inquiries ORDER BY received_at DESC LIMIT ?`)
      .all(safeLimit)
  }

  updateStatus(id, { status, adminNote }) {
    if (status && !ALLOWED_STATUSES.has(status)) {
      return { ok: false, error: 'Invalid status. Use new, in_progress, or resolved.' }
    }

    const existing = this.#db.prepare(`SELECT id, status, admin_note FROM inquiries WHERE id = ?`).get(id)
    if (!existing) {
      return { ok: false, notFound: true, error: 'Inquiry not found.' }
    }

    const nextStatus = status ?? existing.status
    const nextNote = typeof adminNote === 'string' ? adminNote.trim().slice(0, 1000) : existing.admin_note
    this.#db
      .prepare(`UPDATE inquiries SET status = ?, admin_note = ? WHERE id = ?`)
      .run(nextStatus, nextNote, id)

    const updated = this.#db.prepare(`SELECT * FROM inquiries WHERE id = ?`).get(id)
    return { ok: true, inquiry: updated }
  }
}
