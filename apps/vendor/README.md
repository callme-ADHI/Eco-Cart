# EcoCart Vendor (`EC-User`) — Smart Cart Command Console

Static React + Vite + Tailwind CSS tablet/mobile dashboard for EcoCart street-food vendors to manage orders, monitor air-quality & thermal sensors, track tank/waste levels, and check maintenance reminders.

## Run Locally with Node.js

```bash
npm install
npm run build
npm start
```

Serves production assets via Node.js on `http://localhost:3001` (or `PORT` env var). For development hot-reload:

```bash
npm run dev
```

## Deploy

- **GitHub Pages (Node.js `gh-pages`)**: Run `npm run deploy` to build `dist/` and publish to the `gh-pages` branch. Ensure **Settings → Pages → Deploy from a branch (`gh-pages` / `/ (root)`)** is enabled on GitHub.
- **Node.js Host (Render / Railway / VPS)**: Build command `npm install && npm run build`, Start command `npm start`.
- **Static Hosts (Vercel / Netlify / Cloudflare Pages)**: Build command `npm run build`, Output directory `dist`.
