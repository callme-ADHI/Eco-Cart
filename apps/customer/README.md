# EcoCart (EC) — Customer Menu & QR Ordering Site

Static single-page React + Vite + Tailwind CSS customer menu and simulated UPI ordering app for EcoCart smart street-food carts.

## Run Locally with Node.js

```bash
npm install
npm run build
npm start
```

Serves production assets via Node.js on `http://localhost:3000` (or `PORT` env var). For development hot-reload:

```bash
npm run dev
```

## Deploy

- **GitHub Pages (Node.js `gh-pages`)**: Run `npm run deploy` to build `dist/` and publish to the `gh-pages` branch. Ensure **Settings → Pages → Deploy from a branch (`gh-pages` / `/ (root)`)** is enabled on GitHub.
- **Node.js Host (Render / Railway / VPS)**: Build command `npm install && npm run build`, Start command `npm start`.
- **Static Hosts (Vercel / Netlify / Cloudflare Pages)**: Build command `npm run build`, Output directory `dist`.
