import Link from "next/link";
import Doctors from "../components/Doctors";
import ScrollWorld from "../components/ScrollWorld";
import { Reveal } from "../components/motion";
import { CONTACT, SERVICES } from "../data/hospital";

export const metadata = {
  title: "Walk through Shifa Medical Complex | Video scroll tour, Puran, Shangla",
  description:
    "Interactive scroll-scrubbed video walkthrough of Shifa Medical Complex Puran: aerial arrival, reception, OPD & pediatrics, 24/7 laboratory, operation theatre, and inpatient care.",
};

export default function ScrollWorldPage() {
  return (
    <>
      <ScrollWorld />

      <Doctors />

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
          <Reveal>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[.22em] text-teal-700">
              Medical expertise
            </p>
            <h2 className="font-display mb-10 text-4xl text-navy sm:text-5xl">
              Care for every stage of life.
            </h2>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.name} delay={(i % 3) * 0.08}>
                <div className="h-full border border-slate-200 bg-white p-6">
                  <h3 className="font-display mb-2 text-xl text-navy">{s.name}</h3>
                  <p className="text-sm leading-relaxed text-slate-500">{s.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <p className="mt-8 text-sm text-slate-500">
              Also available: ICU, NICU, X-ray and 24/7 laboratory. Confirm availability with
              reception. Scroll through the interactive tour above to explore the campus.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6">
          <Reveal from="scale">
            <h2 className="font-display text-4xl sm:text-5xl">Need care now?</h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-300">
              Book an appointment online, or call reception for urgent help. {CONTACT.address}.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/#booking"
                className="bg-red-700 px-6 py-3.5 font-semibold text-white transition hover:bg-red-800"
              >
                Book appointment
              </Link>
              <a
                href={CONTACT.phoneHref}
                className="bg-white px-6 py-3.5 font-semibold text-navy transition hover:bg-teal-50"
              >
                Call {CONTACT.phoneDisplay}
              </a>
              <Link
                href="/"
                className="border border-white/40 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                Back to homepage
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
