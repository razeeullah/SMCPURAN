import Link from "next/link";
import { Reveal } from "./motion";

export default function Trust() {
  return (
    <section className="mx-auto grid max-w-7xl gap-5 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-3">
      <Reveal from="left">
        <div className="h-full bg-navy p-8 text-white">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[.22em] text-teal-200">In the news</p>
          <h3 className="font-display text-2xl leading-snug">Quintuplets born at Shifa Medical Complex</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            On 1 November 2026, Dawn reported that a woman gave birth to five babies, three boys and two girls, at Shifa Medical Complex in Banglay, Puran. Mother and babies were in good health.
          </p>
          <a className="mt-5 inline-block text-sm font-semibold underline underline-offset-4" href="https://www.dawn.com/news/2041262" target="_blank" rel="noopener noreferrer">Read the Dawn report, 1 Nov 2026</a>
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="h-full border border-slate-200 p-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[.22em] text-teal-700">Licensed</p>
          <h3 className="font-display text-2xl leading-snug text-navy">KP Health Care Commission licensed</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-500">
            Shifa Medical Complex, Mingora Road, Bingalai, Puran, Shangla. Licensed hospital, 30 beds, licence 01-00129/26, active until 3 Feb 2029.
          </p>
        </div>
      </Reveal>
      <Reveal delay={0.2} from="right">
        <div className="h-full border border-slate-200 p-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[.22em] text-teal-700">Patient support</p>
          <h3 className="font-display text-2xl leading-snug text-navy">Sehat Card Plus counter</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-500">
            A dedicated Sehat Card Plus counter in the hospital. Contact reception to ask about eligibility, documentation and covered services. Coverage must be confirmed.
          </p>
          <Link className="mt-5 inline-block text-sm font-semibold text-teal-700 underline underline-offset-4" href="#booking">Ask about Sehat Card</Link>
        </div>
      </Reveal>
    </section>
  );
}
