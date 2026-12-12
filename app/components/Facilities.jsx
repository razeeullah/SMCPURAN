import Image from "next/image";
import { FACILITIES, GALLERY } from "../data/hospital";

const ICONS = {
  pharmacy: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <path d="M9 3h6" />
      <path d="M10 3v3l-2.5 2.5A2 2 0 0 0 7 9.9V19a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9.9a2 2 0 0 0-.5-1.4L14 6V3" />
      <path d="M12 12v4M10 14h4" />
    </svg>
  ),
  nicu: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 14c1.5 3.5 4.2 5.5 7 5.5s5.5-2 7-5.5" />
      <path d="M8.5 14.5c1 1.2 2.2 1.8 3.5 1.8s2.5-.6 3.5-1.8" />
    </svg>
  ),
  icu: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M6 10h2.5l1.5-3 2 6 1.5-3H18" />
      <path d="M8 20h8M12 16v4" />
    </svg>
  ),
  ot: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <path d="M12 3v3" />
      <path d="M7 9a5 5 0 0 1 10 0H7Z" />
      <path d="M9 13v2M12 13v3M15 13v2" />
      <path d="M5 20h14" />
    </svg>
  ),
  xray: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M12 7v10" />
      <path d="M8 9c1.5 0 2.5.8 4 .8s2.5-.8 4-.8" />
      <path d="M8 12.5c1.5 0 2.5.8 4 .8s2.5-.8 4-.8" />
      <path d="M8.5 16c1.2 0 2.2.6 3.5.6s2.3-.6 3.5-.6" />
    </svg>
  ),
  emergency: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <path d="M10 10H6M8 8v4" />
      <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
      <path d="M14 9h4l3 3v5a1 1 0 0 1-1 1h-1" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="17" cy="18" r="2" />
    </svg>
  ),
  lab: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <path d="M6 18h8" />
      <path d="M3 21h18" />
      <path d="M14 21a7 7 0 0 0 0-14h-1" />
      <path d="M9 14h2" />
      <path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z" />
      <path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
    </svg>
  ),
  "sehat-card": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M2 10h20" />
      <path d="M6 15h4" />
      <path d="M16 14.5h2M17 13.5v2" />
    </svg>
  ),
  "private-room": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6" />
      <path d="M3 15h18" />
      <path d="M7 10V7a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3" />
    </svg>
  ),
  "ac-heater": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0Z" />
      <path d="M11.5 9v6" />
      <circle cx="11.5" cy="17" r="1.5" />
    </svg>
  ),
  "power-backup": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
    </svg>
  ),
  "professional-staff": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <circle cx="9" cy="7" r="3" />
      <path d="M3 20v-1a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v1" />
      <path d="M17 8a2.5 2.5 0 1 1 0 5" />
      <path d="M21 20v-1a4 4 0 0 0-3-3.87" />
    </svg>
  ),
};

export default function Facilities() {
  return (
    <section id="facilities" className="border-y border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[.22em] text-teal-700">Inside our hospital</p>
        <h2 className="font-display mb-10 text-4xl text-navy sm:text-5xl">See where care happens.</h2>
        <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FACILITIES.map((f) => (
            <div key={f.key} className="border border-slate-200 bg-white p-5 transition hover:border-teal-700 hover:shadow-md">
              <div className="mb-3 flex h-11 w-11 items-center justify-center bg-teal-50 text-teal-700" aria-hidden="true">
                {ICONS[f.key]}
              </div>
              <h3 className="font-display mb-1.5 text-lg text-navy">{f.name}</h3>
              <p className="text-sm leading-relaxed text-slate-500">{f.description}</p>
            </div>
          ))}
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GALLERY.map((g) => (
            <figure key={g.src} className="overflow-hidden border border-slate-200">
              <Image src={g.src} alt={`${g.caption} at Shifa Medical Complex`} width={800} height={500} className="h-56 w-full object-cover" />
              <figcaption className="bg-white p-3 text-sm font-medium">{g.caption}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-6 text-sm text-slate-500">Images show actual hospital facilities, not necessarily specialty-specific treatment rooms.</p>
      </div>
    </section>
  );
}
