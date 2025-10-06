# āyatt — Teaser Website (Next.js + Tailwind)

Minimal, Apple-style teaser with a large wordmark, tagline, and "Coming soon" chip.
Designed for fast publishing on Vercel.

## Run locally
```bash
npm i
npm run dev
# visit http://localhost:3000
```

## Deploy on Vercel
1. Push this folder to a new GitHub repo (or import directly in Vercel).
2. In Vercel: New Project → Import your repo → Deploy (defaults are fine).
3. Add your domain `ayatt.ai` and `www.ayatt.ai` under **Settings → Domains** and follow the DNS steps.
   - Set primary domain to `www.ayatt.ai` and redirect apex to it, or vice versa.
4. Done. SSL is automatic.

## Customize
- Update the wordmark in `src/components/Logo.tsx` if you provide an SVG.
- Replace `/public/og.png` with a real social card for richer sharing.
