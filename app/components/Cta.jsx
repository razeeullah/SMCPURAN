import Link from "next/link";
import { CONTACT } from "../data/hospital";
import { Reveal, WordFadeIn } from "./motion";

export default function Cta() {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6">
        <Reveal from="scale">
          <h2 className="font-display text-4xl sm:text-5xl">
            <WordFadeIn text="Need care now?" />
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-300">Book an appointment online, or call reception for urgent help.</p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="#booking" className="bg-red-700 px-6 py-3.5 font-semibold text-white transition hover:bg-red-800">Book appointment</Link>
            <a href={CONTACT.phoneHref} className="bg-white px-6 py-3.5 font-semibold text-navy transition hover:bg-teal-50">Call {CONTACT.phoneDisplay}</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
