# Deployment Guide — `marttech.site` (Namecheap Domain)

This guide walks you through deploying the **MartTech** website (`dist/`) and its Node.js inquiry/email API (`server/index.mjs`) to a Linux VPS (Ubuntu/Debian) and connecting your **Namecheap** domain **`marttech.site`** with HTTPS.

---

## Architecture Overview

- **Frontend (`dist/`):** Static React + Vite SPA served by Nginx.
- **Backend API (`server/index.mjs`):** Node.js v22/v24 server on `127.0.0.1:8787`, handling:
  - `POST /api/contact` (SQLite persistence in `server/data/inquiries.db` + SMTP email to `marttechioo@gmail.com`)
  - `GET /api/health`
  - `GET / PATCH /api/inquiries` (protected by `ADMIN_API_KEY`)
- **Reverse Proxy:** Nginx serves `dist/` for `marttech.site` and proxies `/api/*` to `127.0.0.1:8787`.

---

## Step 1: Point Namecheap DNS to Your Server

1. Log in to **Namecheap** → **Domain List** → click **Manage** next to **`marttech.site`**.
2. Open the **Advanced DNS** tab.
3. Remove any default parking/redirect records and add:

| Type | Host | Value | TTL |
| :--- | :--- | :--- | :--- |
| `A Record` | `@` | `<YOUR_SERVER_PUBLIC_IP>` | Automatic |
| `A Record` | `www` | `<YOUR_SERVER_PUBLIC_IP>` | Automatic |

*(DNS propagation typically takes 5–30 minutes.)*

---

## Step 2: Prepare the Server (Ubuntu / Debian)

SSH into your VPS and install **Node.js 24**, **Nginx**, **Certbot**, and **PM2**:

```bash
# 1. Update packages
sudo apt update && sudo apt upgrade -y

# 2. Install Node.js 24 LTS
curl -fsSL https://deb.nodesource.com/setup_24.x | sudo -E bash -
sudo apt install -y nodejs nginx certbot python3-certbot-nginx git

# 3. Install PM2 globally to keep the API running 24/7
sudo npm install -g pm2
```

---

## Step 3: Clone & Build the Website

```bash
sudo mkdir -p /var/www/marttech
sudo chown -R $USER:$USER /var/www/marttech
cd /var/www/marttech

git clone https://github.com/Shivam09xc/Marttech.io-Jwellery-Billing.git .
npm ci
npm run lint
npm run build
```

This creates the production bundle in `/var/www/marttech/dist`.

---

## Step 4: Configure Production `.env`

Create `/var/www/marttech/.env`:

```env
# Frontend optional build-time settings (rebuild with `npm run build` if changed)
VITE_API_BASE_URL=
VITE_LICENSE_SERVER_URL=
VITE_GA_MEASUREMENT_ID=
VITE_PLAUSIBLE_DOMAIN=

# Backend API settings
API_PORT=8787
CORS_ORIGIN=https://marttech.site

# Gmail SMTP for receiving inquiries at marttechioo@gmail.com
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=marttechioo@gmail.com
SMTP_PASS=<YOUR_16_CHAR_GOOGLE_APP_PASSWORD>
CONTACT_RECIPIENT_EMAIL=marttechioo@gmail.com
SEND_CUSTOMER_ACK=true

# Optional webhook & Admin API Bearer token
CONTACT_WEBHOOK_URL=
ADMIN_API_KEY=<GENERATE_A_LONG_RANDOM_SECRET>
```

> **Security Note:** Never commit `.env` to Git. Keep `SMTP_PASS` and `ADMIN_API_KEY` only on the server.

---

## Step 5: Start the Backend API with PM2

```bash
cd /var/www/marttech
pm2 start server/index.mjs --name marttech-api
pm2 save
pm2 startup
```

Verify the API is running locally on the server:

```bash
curl http://127.0.0.1:8787/api/health
# Expected: {"ok":true,"service":"marttech-web-api","smtpConfigured":true}
```

---

## Step 6: Configure Nginx for `marttech.site`

Create `/etc/nginx/sites-available/marttech.site`:

```nginx
server {
    listen 80;
    server_name marttech.site www.marttech.site;

    root /var/www/marttech/dist;
    index index.html;

    # Cache static JS/CSS/images
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    location /screenshots/ {
        expires 30d;
        add_header Cache-Control "public";
    }

    # Proxy API requests to Node.js backend
    location /api/ {
        proxy_pass http://127.0.0.1:8787;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # SPA client-side routing fallback
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

Enable the site and reload Nginx:

```bash
sudo ln -s /etc/nginx/sites-available/marttech.site /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

---

## Step 7: Enable Free HTTPS (SSL) with Certbot

Once Namecheap DNS has propagated to your VPS IP:

```bash
sudo certbot --nginx -d marttech.site -d www.marttech.site
```

Certbot automatically configures SSL certificates, HTTPS redirects, and auto-renewal.

---

## Step 8: Post-Deployment Verification

1. Open `https://marttech.site` and verify the 3D Golden Diamond, scroll animation, and screenshots load cleanly.
2. Check `https://marttech.site/api/health` → should return `{"ok":true,"service":"marttech-web-api","smtpConfigured":true}`.
3. Submit a test inquiry on `https://marttech.site/contact` and confirm:
   - You see the sending animation and confirmation Reference ID.
   - The email arrives at `marttechioo@gmail.com`.
4. Test `/privacy-policy`, `/terms`, and the **Cookie Settings** banner.

---

## Updating the Live Site Later

```bash
cd /var/www/marttech
git pull origin main
npm ci
npm run build
pm2 restart marttech-api
```
