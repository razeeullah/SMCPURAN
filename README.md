# Shifa Medical Complex — Next.js website

Premium hospital website for Shifa Medical Complex, Puran, Shangla.
Rebuilt from the 21st.dev component patterns (mega-menu navbar, hero banner,
bold stats, grid feature cards, team section, book-a-demo appointment form,
booking calendar slots, CTA, big-wordmark footer) as a real React / Next.js app.

## Tech stack

- **Next.js 16** (App Router, JavaScript — no TypeScript)
- **React 19**
- **Tailwind CSS 4** (`@tailwindcss/turbopack`, theme in `app/globals.css`)
- **next/font/google** — Fraunces (headings) + Inter (body)
- **next/image** — real hospital photos in `public/images/`
- **ESLint** (`eslint-config-next`)

No single HTML file, no Tailwind Play CDN. All pages are React components
under `app/components/`, data under `app/data/hospital.js`.

## Run it

```bash
npm install
npm run dev
# open http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

## Content rules

Only verified / user-supplied hospital facts are used. No invented
testimonials, prices, visiting hours or success stories. Booking sends the
form on WhatsApp to 0346 8877806 — staff must confirm, the form alone does
not confirm an appointment.
# SMCPURAN
