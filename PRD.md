# Product Requirements Document (PRD) — SMC PURAN (Shifa Medical Complex)

## 1. Product Overview
- **Product Name:** Shifa Medical Complex (SMC Puran) Digital Healthcare Platform
- **Location:** Main Mingora Road, Bangalai, Aloch Puran, Shangla, Khyber Pakhtunkhwa, Pakistan
- **Primary Domain:** `https://smcpuran1.vercel.app`
- **Established:** 2023
- **Objective:** Transform the hospital's web presence into a trustworthy, mobile-first, conversion-focused healthcare platform that helps patients in Puran and Shangla discover verified specialists, inspect hospital facilities, and initiate appointment inquiries directly with reception via WhatsApp.

> [!IMPORTANT]
> **Data Integrity Rule:** Never fabricate doctors, qualifications, OPD schedules, facilities, certifications, testimonials, or statistics. Every clinical claim and schedule must state that hospital reception confirms final availability.

---

## 2. Target Users & Core Journeys

| Persona | Primary Goal | Key Entry Points |
| :--- | :--- | :--- |
| **Outpatient / Family Member** | Find a specialist, check OPD timing, and inquire about an appointment | Hero Booking Bar, `/doctors`, `/doctors/[slug]`, WhatsApp |
| **Emergency Patient / Attendant** | Reach reception immediately without waiting for chat replies | Utility Bar (`0346 8877806`), Emergency Strip, Sticky Mobile Call CTA |
| **First-Time Visitor** | Prepare documents (CNIC, Sehat Card Plus) and find directions | `/patient-guide`, `/contact` (Google Maps), `/facilities` |

---

## 3. Verified Hospital Data Inventory

### 3.1 Contact & Official Channels
- **Phone / Emergency / Reception:** `0346 8877806` (`tel:+923468877806`)
- **WhatsApp:** `https://wa.me/923468877806` (International: `923468877806`)
- **Email:** `smcpuran2023@gmail.com`
- **Facebook:** `https://www.facebook.com/profile.php?id=100070098468852`
- **Address:** Main Mingora Road, Bangalai, Aloch Puran, Shangla, Khyber Pakhtunkhwa

### 3.2 Departments & Services (13 Total)
1. **Cardiology** — Heart health and interventional cardiology consultations.
2. **Pediatrics** — Specialist consultations for infants and children.
3. **Gynecology & obstetrics** — Women's health, pregnancy care and fertility consultations.
4. **General & laparoscopic surgery** — General, laparoscopic and bariatric surgery consultations.
5. **Gastroenterology** — Digestive and gastrointestinal specialist consultations.
6. **ENT** — Ear, nose and throat specialist consultations.
7. **Internal medicine** — General medical consultations, including diabetes and blood pressure.
8. **Neurology** — Visiting neurology and stroke specialist services advertised previously; confirm availability.
9. **Diagnostics** — Laboratory testing and X-ray services.
10. **Laboratory** — 24/7 laboratory testing services.
11. **ECG** — ECG heart monitoring services.
12. **X-ray** — X-ray imaging services.
13. **Operation theater** — Modern operation theatres for surgical care.

### 3.3 Doctors Directory (13 Verified Consultants)
- **Pediatrics:** Dr. Muhammad Waqas, Dr. Taskeen Naz, Dr. Irfan Ullah, Prof. Dr. Ihsan ul Haq
- **Gynecology & obstetrics:** Dr. Shafaq Bakhtawar
- **General & laparoscopic surgery:** Dr. Maria Siddiqi, Dr. Zubair Ahmad
- **ENT:** Dr. Abdul Sattar
- **Cardiology:** Dr. Irshad Ahmad, Prof. Dr. Sher Bahadur Khan
- **Gastroenterology:** Dr. Suleman Khan
- **Internal medicine:** Dr. Ashfaq Ahmad, Dr. Junaid Khan

### 3.4 Facilities (12) & Verified Media Assets
- **Facilities:** Pharmacy, NICU, ICU, Operation Theater, X-Ray, Emergency Situation Handling, Laboratory, Sehat Card, Private Room, AC & Heater Service, Power Backup, Professional Staff.
- **Verified Images (`public/images/`):**
  - `logo.jpg` — Official SMC PURAN circular logo
  - `hero.webp` — Hospital exterior in Puran, Shangla
  - `reception.webp` — Main reception & registration desk (`HCCR 9007 2024`)
  - `gallery-reception.webp` — Emergency room entrance
  - `gallery-emergency.webp` — Sehat Card Plus facilitation counter
  - `gallery-entrance.webp` — Operation theater
  - `gallery-inpatient.webp` — SMC Pharmacy
  - `gallery-ward.webp` — Surgical suite
  - `kp-hcc-licence.jpg` — KP HCC assessment letter (13 February 2026)

---

## 4. Functional Requirements

### 4.1 WhatsApp Appointment Flow (No Backend Required)
- **Prefilled Base Message:**
  `"Assalam-o-Alaikum, I would like to inquire about booking an appointment at SMC PURAN Hospital. Please guide me regarding doctor availability and appointment timings."`
- **Touchpoints:**
  1. Navbar `Book Appointment` CTA
  2. Hero Glassmorphic Quick-Booking Bar (`Department`, `Doctor`, `Date` -> `Book Now`)
  3. Doctor Profile Pages & Directory Cards (`appointmentFor(doctor.name)`)
  4. `/appointments` Preferred Time Request Form (`specialty`, optional `date` in `Asia/Karachi`, optional `time` slot)
  5. Bottom Teal CTA Banner & Sticky Mobile/Desktop WhatsApp Bar
- **Privacy & Confirmation Rules:**
  - Never collect CNIC, symptoms, or medical records on public forms.
  - Always display a clear notice that the form prepares a WhatsApp message locally and reception must confirm availability.

### 4.2 Pages & Routes
| Route | Purpose |
| :--- | :--- |
| `/` | Homepage: Hero + Quick Booking Bar, Core Specialties, Why Choose SMC, Facilities Gallery, Doctors Preview, Trust & News, Emergency Strip, Teal CTA Banner |
| `/about` | Hospital story (est. 2023), reception photo, trust credentials |
| `/departments` | Full 13-department directory |
| `/departments/[slug]` | Department detail + WhatsApp inquiry + matching specialists |
| `/doctors` | Searchable & filterable consultant directory (text search + dropdown + specialty pills) |
| `/doctors/[slug]` | Individual consultant profile + `Physician` JSON-LD + WhatsApp booking |
| `/facilities` | 6-photo lightbox gallery + 12-item facilities directory |
| `/patient-guide` | 4-step visit preparation guide (Before, On Arrival, During, After) |
| `/appointments` | Guided WhatsApp appointment request builder |
| `/resources` | Patient preparation links, facilities overview, Dawn news report + `Article` JSON-LD |
| `/contact` | Reception phone, email, Facebook, WhatsApp, Google Maps embed & directions link |
| `/privacy` | Privacy disclosure for local WhatsApp inquiry flow |

---

## 5. Non-Functional Requirements (SEO, Accessibility & Performance)
- **SEO:** Unique metadata/canonical URLs per route, `sitemap.xml`, `robots.txt`, Open Graph + Twitter cards, and Schema.org JSON-LD (`Hospital`, `MedicalOrganization`, `Physician`, `BreadcrumbList`, `Article`).
- **Local SEO:** Natural integration of *Hospital in Puran*, *Hospital in Shangla*, *Doctors in Puran*, *Medical services in Shangla*, and *SMC PURAN Hospital*.
- **Accessibility (WCAG 2.2 AA):** Skip-to-content link, semantic landmarks (`header`, `main`, `nav`, `footer`), `aria-expanded` mobile drawer, `role="dialog"` + `Escape`/Arrow-key lightbox, `role="status"` live regions, `prefers-reduced-motion` support.
- **Performance:** `next/font/google` (`Manrope`, `Inter`) with `display: "swap"`, `next/image` WebP assets with responsive `sizes`, `priority` on hero image, lazy-loaded Google Maps iframe.
