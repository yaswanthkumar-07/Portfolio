# DEPLOYMENT.md — Cloudflare Pages Production Deployment

- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Custom domain**: `yaswanthkumar.xyz` (enforce HTTPS)
- **SPA fallback & SEO**: All 17 core/project routes are prerendered into static `dist/<route>/index.html` directories. `dist/404.html` serves unknown routes cleanly.
- **Asset generation**: Run `node scripts/generate-assets.mjs` whenever updating `public/og-image.png`, `public/apple-touch-icon.png`, or `public/favicon.ico`.
