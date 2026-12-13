import Link from "next/link";
import Doctors from "../components/Doctors";
import ScrollWorld from "../components/ScrollWorld";
import Services from "../components/Services";
import { Reveal } from "../components/motion";
import { CONTACT } from "../data/hospital";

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

      <Services />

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
