import Link from "next/link";
import { CONTACT, SERVICES } from "../data/hospital";
import { Reveal } from "./motion";

export default function Footer() {
  return (
    <footer id="contact" className="bg-navy-dark text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pb-6 pt-14 sm:px-6">
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-4">
          <Reveal>
          <div>
            <p className="font-display mb-3 text-xl text-white">Shifa Medical Complex</p>
            <p className="text-sm leading-relaxed">Your health is our priority. Specialist consultations, diagnostics, inpatient and outpatient care in Puran, Shangla.</p>
            <p className="mt-4 text-sm font-semibold text-teal-200">Emergency open 24/7</p>
          </div>
          </Reveal>
          <Reveal delay={0.08}>
          <div>
            <p className="mb-3 font-semibold text-white">Services</p>
            <ul className="space-y-2 text-sm">{SERVICES.slice(0, 6).map((s) => <li key={s.name}><Link href="/#services">{s.name}</Link></li>)}</ul>
          </div>
          </Reveal>
          <Reveal delay={0.16}>
          <div>
            <p className="mb-3 font-semibold text-white">Patients</p>
            <ul className="space-y-2 text-sm">
              <li><Link href="/#booking">Book appointment</Link></li>
              <li><Link href="/#doctors">Find a doctor</Link></li>
              <li><Link href="/#patient-guide">Patient guide</Link></li>
              <li><Link href="/#facilities">Facilities</Link></li>
              <li><Link href="/scroll-world">Scroll tour</Link></li>
            </ul>
          </div>
          </Reveal>
          <Reveal delay={0.24}>
          <div>
            <p className="mb-3 font-semibold text-white">Contact</p>
            <ul className="space-y-2 text-sm">
              <li>{CONTACT.address}</li>
              <li><a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a></li>
              <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li><a href={CONTACT.facebook}>Facebook</a></li>
            </ul>
          </div>
          </Reveal>
        </div>
        <Reveal from="scale">
        <p className="wordmark font-display mt-10 select-none text-center" aria-hidden="true">SHIFA MEDICAL COMPLEX</p>
        </Reveal>
        <div className="mt-6 flex flex-wrap justify-between gap-3 text-xs text-slate-400">
          <span>© 2026 Shifa Medical Complex Puran</span>
          <span>Verify credentials, OPD, licensing and services before relying on this site.</span>
        </div>
      </div>
    </footer>
  );
}
