"use client";

import { SERVICES } from "../data/hospital";
import { Reveal } from "./motion";

export default function Services() {
  function book(name) {
    const select = document.getElementById("bookingSelect");
    if (select) select.value = name;
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  }
  return (
    <section id="services" className="border-y border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <Reveal>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[.22em] text-teal-700">Medical expertise</p>
          <h2 className="font-display text-4xl text-navy sm:text-5xl">Care for every stage of life.</h2>
          <p className="mt-4 text-slate-500">Explore the hospital&apos;s specialties and find the right consultant. Please confirm current availability before visiting.</p>
        </div>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.name} delay={(i % 3) * 0.08}>
              <div className="h-full border border-slate-200 bg-white p-6 transition hover:border-teal-700 hover:shadow-lg">
                <div className="mb-4 flex h-11 w-11 items-center justify-center bg-teal-50 text-lg font-bold text-teal-700">+</div>
                <h3 className="font-display mb-2 text-xl">{s.name}</h3>
                <p className="text-sm leading-relaxed text-slate-500">{s.description}</p>
                <button onClick={() => book(s.name)} className="mt-4 text-sm font-semibold text-teal-700 underline underline-offset-4">
                  Book this service
                </button>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-slate-500">Also available: ICU, NICU, X-ray and 24/7 laboratory. Confirm availability with reception.</p>
      </div>
    </section>
  );
}
