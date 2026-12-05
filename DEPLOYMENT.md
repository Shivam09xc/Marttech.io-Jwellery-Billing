# Deployment Guide — MartTech Website

This document describes how to build, configure, and deploy the **MartTech** Jewellery Billing Software showcase website and its companion Node.js API.

> **Status:** The production build and local verification are complete. The website is not yet deployed to a remote server; follow the steps below when provisioning your production host and domain.

---

## 1. Production Build

Run the type-checker and Vite production build:

```bash
npm ci
npm run lint
npm run build
```

This generates static assets in `dist/`:
- `dist/index.html`
- `dist/assets/*` (code-split vendor and route chunks)

---

## 2. Environment Variables

Copy `.env.example` and configure only the variables relevant to your deployment:

### Frontend (`VITE_*` — baked in at build time)

| Variable | Description | Example |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | Base URL for website API if hosted on a separate origin. Leave empty when `/api` is reverse-proxied on the same domain. | `https://api.bsjewellers.example` |
| `VITE_LICENSE_SERVER_URL` | Optional public base URL of the separate `license-server` (used only for public `/health` checks). **Never place secrets or admin tokens here.** | `https://license.marttech.example` |
| `VITE_GA_MEASUREMENT_ID` | Optional Google Analytics 4 Measurement ID (`anonymize_ip: true` enabled). | `G-XXXXXXXXXX` |
| `VITE_PLAUSIBLE_DOMAIN` | Optional Plausible Analytics domain for privacy-conscious tracking. | `bsjewellers.example` |

### Backend API (`server/index.mjs`)

| Variable | Default | Description |
| :--- | :--- | :--- |
| `API_PORT` | `8787` | Port the Node.js API listens on |
| `CORS_ORIGIN` | `http://localhost:5173` | Allowed frontend origin (set to your production `https://` domain) |
| `CONTACT_WEBHOOK_URL` | `""` | Optional webhook URL to forward validated contact inquiries |
| `SMTP_HOST` | `""` | SMTP server host (e.g. `smtp.gmail.com`) for receiving inquiry emails |
| `SMTP_PORT` | `587` | SMTP port (`587` for STARTTLS, `465` for SSL) |
| `SMTP_SECURE` | `false` | Set `true` when using port `465` |
| `SMTP_USER` | `""` | SMTP username / sender email address |
| `SMTP_PASS` | `""` | SMTP password or Gmail 16-character App Password |
| `CONTACT_RECIPIENT_EMAIL` | `SMTP_USER` | Inbox email address where inquiries are delivered |
| `SEND_CUSTOMER_ACK` | `true` | Send automatic confirmation email to customer when SMTP is configured |
| `ADMIN_API_KEY` | `""` | Bearer token required for `GET /api/inquiries` and `PATCH /api/inquiries/:id` |

---

## 3. Domain & Reverse Proxy Configuration (Nginx Example)

Serve `dist/` as static files with SPA fallback (`try_files $uri /index.html;`) and proxy `/api/` to `server/index.mjs`:

```nginx
server {
    listen 443 ssl http2;
    server_name bsjewellers.yourdomain.com;

    root /var/www/bs-jewellers-web/dist;
    index index.html;

    # Static asset caching
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Proxy API requests to Node.js backend
    location /api/ {
        proxy_pass http://127.0.0.1:8787;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # SPA client-side routing fallback
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### DNS Records
1. Point an `A` (and/or `AAAA`) record for your domain (`@` or subdomain) to your server IP, or a `CNAME` to your static host.
2. Issue a TLS certificate (e.g., Let's Encrypt / Certbot or Cloudflare Full Strict) so HTTPS is enforced.
3. Set `CORS_ORIGIN=https://bsjewellers.yourdomain.com` on the Node API process (managed via `systemd` or `pm2`).

---

## 4. Publishing Real Software Releases

To enable direct installer downloads on `/download`:
1. Host signed Windows (`.exe` / `.msi`) and Linux (`.AppImage` / `.deb`) installers on your release CDN or object storage.
2. Either update `downloadUrl` and `sha256` in `src/config/releases.ts` and rebuild, **or** place a `releases.json` manifest at `server/data/releases.json` for dynamic serving via `GET /api/releases`.
