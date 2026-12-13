"use client";

import Image from "next/image";
import { NumberTicker, Parallax, Reveal, WordFadeIn } from "./motion";

export default function Stats() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2">
      <Reveal>
        <p className="mb-4 text-xs font-semibold uppercase tracking-[.22em] text-teal-700">Why Shifa</p>
        <h2 className="font-display text-4xl leading-tight text-navy sm:text-5xl">
          <WordFadeIn text="Healthcare rooted in community." />
        </h2>
        <p className="font-display mt-8 text-6xl text-navy sm:text-7xl">
          <NumberTicker value={10000} suffix="+" />
        </p>
        <p className="mt-2 text-slate-500">patients served since 2023, at a licensed private hospital on Main Mingora Road, Puran.</p>
        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          <div className="border border-slate-200 p-4"><b className="font-display block text-2xl text-navy"><NumberTicker value={13} /></b><span className="text-xs text-slate-500">Specialties and services</span></div>
          <div className="border border-slate-200 p-4"><b className="font-display block text-2xl text-navy"><NumberTicker value={10} /></b><span className="text-xs text-slate-500">Consultants listed</span></div>
          <div className="border border-slate-200 p-4"><b className="font-display block text-2xl text-navy"><NumberTicker value={30} /></b><span className="text-xs text-slate-500">Licensed beds</span></div>
        </div>
      </Reveal>
      <Reveal delay={0.15} from="right">
        <div className="overflow-hidden border border-slate-200">
          <Parallax amount={20}>
            <Image src="/images/reception.webp" alt="Shifa Medical Complex reception" width={1200} height={800} sizes="(min-width: 1024px) 50vw, 100vw" className="h-[420px] w-full scale-110 object-cover" />
          </Parallax>
        </div>
      </Reveal>
    </section>
  );
}
