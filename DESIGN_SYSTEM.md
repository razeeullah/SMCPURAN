# Design System & UI Specification — SMC PURAN

## 1. Visual Direction
The interface combines **modern healthcare SaaS clarity** (light medical teal, soft ice-blue bands, glassmorphic quick-booking bar, rounded photo cards) with **restrained, high-trust healthcare typography** (`Manrope` + `Inter`).

---

## 2. Color Tokens (`app/globals.css`)

| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--teal` | `#2d959b` | Primary brand actions, active pills, icons, `Book Now` |
| `--teal-dark` | `#0e636b` | Hover states, eyebrows, links, sticky CTA |
| `--teal-deep` | `#0b4a52` | Utility top bar, dark gradient anchor |
| `--ice` | `#eef6f8` | Alternating section backgrounds (`Why Choose`, `Doctors`, `PageIntro`) |
| `--ice-border` | `#dcebf0` | Subtle borders on ice-blue bands & avatar rings |
| `--ink` | `#1e293b` | Headings (`h1`, `h2`, `h3`) |
| `--text` | `#334155` | Body copy |
| `--muted` | `#64748b` | Secondary descriptions, captions, footer copyright |
| `--line` | `#e2e8f0` | Card borders, dividers |
| Emergency Accent | `#9f2323` / `#fff5f5` | 24/7 Emergency callout strip & mobile call CTA |

---

## 3. Typography System
- **Display / Headings:** `Manrope` (`font-weight: 750`, tight tracking `-0.03em` to `-0.04em`)
  - `h1`: `clamp(2.5rem, 4.8vw, 4.1rem)` (`line-height: 1.14`)
  - `h2`: `clamp(1.55rem, 2.5vw, 2.1rem)`
  - `h3`: `1.08rem`
- **Body:** `Inter` (`16px` base, `line-height: 1.6`, max prose measure `58ch–760px`)
- **Eyebrow:** `0.72rem`, uppercase, `letter-spacing: 0.14em`, `font-weight: 700`, `--teal-dark`

---

## 4. Radii & Elevation
- `--radius-sm`: `10px` (inputs, selects, form notices)
- `--radius`: `16px` (photo cards, doctor cards, trust cards, emergency strip)
- `--radius-lg`: `22px` (teal gradient CTA banner)
- **Pills:** `999px` (`.btn`, `.doctor-actions a`, `.filter-pill`, `.sticky-actions a`)
- **Card Shadow:** `0 10px 30px -10px rgba(15, 75, 84, 0.1), 0 2px 8px rgba(15, 75, 84, 0.04)`
- **Glassmorphic Shadow:** `0 18px 45px -12px rgba(14, 74, 82, 0.18)`

---

## 5. Core Component Specifications

### 5.1 Sticky Header (`Navbar.jsx`)
- **Utility Strip:** `34px` height, `--teal-deep` background, address on left, `24/7 Emergency & Reception: 0346 8877806` on right.
- **Main Bar:** `72px` height, `rgba(255, 255, 255, 0.92)` with `backdrop-filter: blur(14px)`.
- **Right Actions:** Search icon (`38px` circle linking to `/doctors`) + `Book Appointment` pill button.

### 5.2 Hero & Floating Glassmorphic Booking Bar (`Hero.jsx`)
- **Background:** Full-bleed `/images/hero.webp` with left-to-right mist gradient (`95deg`, `rgba(241, 247, 249, 0.96)` at `0%` fading to `0.04` at `100%`) so the left headline is high-contrast while the hospital building remains crisp on the right.
- **Glassmorphic Bar:** `rgba(255, 255, 255, 0.78)` + `backdrop-filter: blur(16px)`, `20px` radius, 4-column grid (`Department`, `Doctor`, `Date`, `Book Now` pill).
- **Custom Select Chevron:** `appearance: none` with embedded SVG chevron at `right: 12px center` and `padding-right: 36px`.

### 5.3 Specialty Photo Cards (`Services.jsx`)
- **Layout:** 4-column grid (`.grid-4`), `155px` image header with `object-fit: cover` and a `38px` circular white icon badge overlapping the top-left (`top: 12px; left: 12px`).
- **Hover:** `translateY(-4px)` + subtle `1.04` image scale.

### 5.4 Why Choose Strip (`Services.jsx`)
- **Surface:** `.ice-band` (`#eef6f8` with `1px solid #dcebf0` top/bottom).
- **Layout:** 4-column horizontal items (`.why-grid`), each with a `44px` circular white icon badge + concise title & 2-line description.

### 5.5 Facilities Gallery & Lightbox (`Facilities.jsx`)
- **Grid:** 4-column `.photo-card` grid on homepage, 3-column/4-column extended grid on `/facilities`.
- **Lightbox Modal:** Full-viewport backdrop (`rgba(11, 46, 52, 0.88)` + `blur(8px)`), `role="dialog"`, `aria-modal="true"`, Prev/Next/Close circular buttons, keyboard `Escape` / `ArrowLeft` / `ArrowRight`.

### 5.6 Rounded Teal Gradient CTA Banner (`UI.jsx`)
- **Background:** `linear-gradient(108deg, #1b6b75 0%, #38999f 55%, #76bfc2 100%)`
- **Radius:** `22px`
- **Actions:** White primary pill (`Book via WhatsApp`) + translucent white-bordered secondary pill (`Patient Guide`).

---

## 6. Responsive Breakpoints

| Breakpoint | Behavior |
| :--- | :--- |
| **Desktop (`> 1080px`)** | Full 6-link desktop nav, 4-col hero booking bar, 4-col specialties/why-choose/facilities, 3-col doctors/trust |
| **Tablet (`<= 1080px`)** | Mobile menu toggle replaces desktop nav; 2-col hero booking bar; 2-col specialties, why-choose, facilities |
| **Small Tablet (`<= 780px`)** | 1-col doctor/trust/split/booking grids; stacked CTA banner, emergency strip, and footer top row |
| **Mobile (`<= 560px`)** | 1-col everywhere; `72px` bottom padding for full-width sticky bottom bar (`Call reception` in crimson + `Book via WhatsApp` in teal) |
