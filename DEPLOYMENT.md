# Deployment Guide — `marttech.site`

You can deploy the **MartTech** website and inquiry email API either **$0/month on Free Cloud Hosting** (recommended to start) or on a **Linux VPS**.

---

## Option A: Free Deployment ($0 / Month) — Vercel + Render + Namecheap

### 1. Deploy the Backend Email API on Render (Free)
1. Go to [render.com](https://render.com) and sign in with GitHub.
2. Click **New +** → **Web Service** → select your repo **`Marttech.io-Jwellery-Billing`**.
3. Configure the service:
   - **Name:** `marttech-api`
   - **Runtime:** `Node`
   - **Build Command:** `npm ci`
   - **Start Command:** `node server/index.mjs`
   - **Instance Type:** `Free`
4. Open the **Environment** tab and add these Environment Variables:
   - `API_PORT` = `10000` *(Render sets `PORT`, or set `API_PORT=10000`)*
   - `CORS_ORIGIN` = `https://marttech.site`
   - `SMTP_HOST` = `smtp.gmail.com`
   - `SMTP_PORT` = `587`
   - `SMTP_SECURE` = `false`
   - `SMTP_USER` = `marttechioo@gmail.com`
   - `SMTP_PASS` = `<YOUR_16_CHAR_GOOGLE_APP_PASSWORD>`
   - `CONTACT_RECIPIENT_EMAIL` = `marttechioo@gmail.com`
   - `SEND_CUSTOMER_ACK` = `true`
   - `ADMIN_API_KEY` = `<ANY_RANDOM_SECRET>`
5. Click **Deploy Web Service** and copy your Render URL (example: `https://marttech-api.onrender.com`).

> **Note on Render Free Tier:** Free instances sleep after 15 minutes of inactivity (waking up in ~30 seconds on the next request), and local disk resets on redeploy—your inquiries are still delivered straight to `marttechioo@gmail.com` via SMTP.

---

### 2. Deploy the Frontend Website on Vercel (Free)
*(Cloudflare Pages or Netlify also work with the included `public/_redirects` file.)*

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
2. Click **Add New...** → **Project** → import **`Marttech.io-Jwellery-Billing`**.
3. Framework Preset should auto-detect **Vite** (`npm run build`, output directory `dist`).
4. Under **Environment Variables**, add:
   - `VITE_API_BASE_URL` = `https://marttech-api.onrender.com` *(your exact Render URL from Step 1, no trailing slash)*
5. Click **Deploy**.

---

### 3. Connect Your Namecheap Domain (`marttech.site`)
1. In **Vercel** → your project → **Settings** → **Domains**:
   - Add **`marttech.site`** and **`www.marttech.site`**.
   - Vercel will show you the exact `A` and `CNAME` records to add (typically `A` `@` → `76.76.21.21` and `CNAME` `www` → `cname.vercel-dns.com`).
2. Log in to **Namecheap** → **Domain List** → **Manage** (`marttech.site`) → **Advanced DNS**:
   - Remove any default parking/redirect records.
   - Add the `A` and `CNAME` records shown by Vercel.
3. Wait 5–30 minutes for DNS + automatic free SSL certificate in Vercel.

---

### 4. Verify Live Site
- Visit `https://marttech.site` (check the 3D Golden Diamond, scroll animation, `/privacy-policy`, `/terms`, and Cookie banner).
- Visit `https://marttech-api.onrender.com/api/health` → should show `{"ok":true,"service":"marttech-web-api","smtpConfigured":true}`.
- Submit a test inquiry on `https://marttech.site/contact` and confirm it arrives in **`marttechioo@gmail.com`**.

---

## Option B: Self-Hosted VPS Deployment (Ubuntu + Nginx + PM2)

If you later move to a VPS:

1. Point Namecheap `A` records (`@` and `www`) to your VPS IP.
2. Install Node.js 24, Nginx, Certbot, and PM2:
   ```bash
   sudo apt update && sudo apt install -y nginx certbot python3-certbot-nginx git
   curl -fsSL https://deb.nodesource.com/setup_24.x | sudo -E bash -
   sudo apt install -y nodejs
   sudo npm install -g pm2
   ```
3. Clone, build, and start API:
   ```bash
   git clone https://github.com/Shivam09xc/Marttech.io-Jwellery-Billing.git /var/www/marttech
   cd /var/www/marttech
   npm ci && npm run build
   # Create .env with CORS_ORIGIN=https://marttech.site and your SMTP settings
   pm2 start server/index.mjs --name marttech-api && pm2 save
   ```
4. Configure Nginx (`root /var/www/marttech/dist`, `try_files $uri $uri/ /index.html;`, and `proxy_pass http://127.0.0.1:8787` for `/api/`) and run:
   ```bash
   sudo certbot --nginx -d marttech.site -d www.marttech.site
   ```
