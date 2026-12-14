# Technical Architecture Document — SMC PURAN

## 1. Technology Stack
- **Framework:** Next.js `16.5.1` (App Router)
- **UI Library:** React `19.3.1`
- **Styling:** Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`) + custom CSS tokens in `app/globals.css`
- **Fonts:** `next/font/google` (`Manrope` & `Inter`)
- **Linting:** ESLint `^10` with `eslint-config-next` (`16.5.1`)
- **Hosting Target:** Vercel (`https://smcpuran1.vercel.app`)

---

## 2. Directory Structure
```text
├── next.config.mjs          # outputFileTracingRoot & CSS loader config
├── eslint.config.mjs        # Next.js Core Web Vitals lint rules
├── package.json
├── public/images/           # Optimized WebP/JPG hospital photography & logo
└── app/
    ├── globals.css          # Design tokens, layout grids, responsive rules
    ├── layout.js            # RootLayout, fonts, global metadata, Hospital JSON-LD
    ├── page.js              # Homepage composition
    ├── not-found.js         # Custom 404 page
    ├── robots.js            # /robots.txt generator
    ├── sitemap.js           # /sitemap.xml generator (all 41 routes)
    ├── data/
    │   └── hospital.js      # Single source of truth for all hospital data & URLs
    ├── components/
    │   ├── UI.jsx           # Icon, SectionHead, Action, JsonLd, PageIntro, pageMeta, AppointmentCTA
    │   ├── Navbar.jsx       # Utility bar, sticky header, mobile drawer (Client)
    │   ├── Hero.jsx         # Photographic hero + glassmorphic quick-booking bar (Client)
    │   ├── Services.jsx     # Core specialties 4-col grid + WhyChoose band
    │   ├── Facilities.jsx   # Gallery + keyboard-accessible LightboxModal (Client)
    │   ├── Doctors.jsx      # DoctorCard, DoctorDirectory, homepage preview (Client)
    │   ├── Trust.jsx        # KP HCC, Sehat Card Plus, Dawn news cards
    │   ├── Emergency.jsx    # 24/7 direct phone emergency strip
    │   ├── Booking.jsx      # /appointments WhatsApp message builder (Client)
    │   ├── PatientGuide.jsx # 4-step visit preparation grid
    │   ├── WhatsAppButton.jsx # Sticky mobile/desktop quick actions
    │   └── Footer.jsx       # Minimal white footer
    ├── about/page.js
    ├── appointments/page.js
    ├── contact/page.js
    ├── departments/page.js & [slug]/page.js
    ├── doctors/page.js & [slug]/page.js
    ├── facilities/page.js
    ├── patient-guide/page.js
    ├── privacy/page.js
    └── resources/page.js
```

---

## 3. Data & URL Architecture (`app/data/hospital.js`)

All UI components import from `app/data/hospital.js` to guarantee zero drift:

```js
export const HOSPITAL = {
  name: "Shifa Medical Complex",
  shortName: "SMC Puran",
  location: "Puran, Shangla",
  established: 2023,
  logo: "/images/logo.jpg",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://smcpuran1.vercel.app",
  emergency: "24/7 emergency care",
};
```

### Centralized Helpers
- `slug(name)` — Deterministic URL slug generator for `/doctors/[slug]` and `/departments/[slug]`.
- `getInitials(name)` — Strips `Prof. ` and `Dr. ` prefixes to generate 2-letter avatar initials.
- `whatsappLink(message)` — Encodes `https://wa.me/923468877806?text=...`.
- `appointmentFor(name)` — Appends `\nPreferred doctor or service: ${name}` to the base inquiry message.
- `mapUrl` & `mapEmbedUrl` — Encodes the verified hospital address for Google Maps links and `<iframe>` embeds.

---

## 4. Rendering & Routing Strategy

```mermaid
flowchart LR
    A["Static Routes (SSG)"] --> B["/, /about, /departments, /facilities, /patient-guide, /resources, /contact, /privacy"]
    C["Dynamic SSG (generateStaticParams)"] --> D["/departments/[slug] (13) & /doctors/[slug] (13)"]
    E["Dynamic SSR (searchParams)"] --> F["/doctors?q=...&specialty=... & /appointments?doctor=..."]
```

- **Static & SSG Pages:** Pre-rendered at build time (`○` and `●` in Next.js build output). `dynamicParams = false` ensures unknown slugs return a clean `404`.
- **Query-Driven Pages:** `/doctors` and `/appointments` await `searchParams` (Next.js 16 async request API) to hydrate initial filters or preselected doctor names.
- **Client Boundaries:** Only interactive islands (`Navbar`, `Hero`, `Doctors`, `Facilities`, `Booking`) use `"use client"`. All layout, SEO, and static sections remain Server Components.

---

## 5. SEO & Structured Data Pipeline
1. **Root Metadata (`app/layout.js`):** Sets `metadataBase`, `title.template` (`%s | Shifa Medical Complex`), and default OpenGraph/Twitter image (`/images/hero.webp`).
2. **Per-Page Metadata (`pageMeta` in `UI.jsx`):** Generates `title`, `description`, `alternates.canonical`, `openGraph`, and `twitter` for every page.
3. **JSON-LD (`JsonLd` in `UI.jsx`):** Sanitizes `<` as `\u003c` and emits:
   - `Hospital` + `MedicalOrganization` on all pages (`layout.js`)
   - `BreadcrumbList` on all inner pages (`PageIntro`)
   - `Physician` on `/doctors/[slug]`
   - `Article` on `/resources`
4. **Crawlability:** `app/sitemap.js` dynamically lists all static routes + 13 department slugs + 13 doctor slugs. `app/robots.js` allows `/` and references `/sitemap.xml`.

---

## 6. Build & Deployment Notes
- **Local Development:** `npm run dev`
- **Linting:** `npm run lint` (ESLint Core Web Vitals)
- **Production Build:** `npm run build` (or `npx next build --webpack` in restricted loopback environments)
- **Environment Variable:** Set `NEXT_PUBLIC_SITE_URL=https://smcpuran1.vercel.app` in Vercel project settings.
