# MartTech — Jewellery Billing Software Showcase

Commercial product website for **MartTech**, showcasing our **Jewellery Billing & Shop Management Software** for **Windows** and **Linux** alongside custom management software engineering.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS v4, Framer Motion, Lucide Icons
- **Routing & SEO:** React Router DOM with per-route `<SeoHead />` metadata and code-split routes
- **Backend API:** Lightweight Node.js HTTP server (`server/index.mjs`) with server-side validation, honeypot + timing spam protection, and per-IP sliding-window rate limiting

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment (optional for local dev):**
   ```bash
   cp .env.example .env
   ```

3. **Start the frontend dev server:**
   ```bash
   npm run dev
   ```

4. **Start the website API server (in a separate terminal):**
   ```bash
   npm run dev:api
   ```
   Vite automatically proxies `/api/*` requests to `http://localhost:8787`.

## Configuration Files

- **Pricing Tiers:** `src/config/pricing.ts` (editable placeholder pricing until commercial rates are finalized)
- **Software Releases & Installers:** `src/config/releases.ts` (set `downloadUrl` and `sha256` once release binaries are published; or serve dynamically from `server/data/releases.json` via `GET /api/releases`)
- **Contact & Support Details:** `src/config/contact.ts` (business email, WhatsApp number, support hours)
- **Screenshots Gallery:** `src/data/screenshots.ts` (set `imageSrc` on each screen to replace built-in UI mockups with actual PNG/WebP screenshots)

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite development server |
| `npm run dev:api` | Start the Node.js website API (`server/index.mjs`) |
| `npm run lint` | Run `oxlint` static analysis |
| `npm run build` | Type-check (`tsc -b`) and build production bundle into `dist/` |
| `npm run preview` | Preview the production `dist/` build locally |

See [DEPLOYMENT.md](./DEPLOYMENT.md) for production hosting, environment variables, and domain configuration.
