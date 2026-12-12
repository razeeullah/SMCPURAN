"use client";

import { useState } from "react";
import { DOCTORS } from "../data/hospital";
import { Reveal } from "./motion";

export default function Doctors() {
  const [query, setQuery] = useState("");
  const filtered = DOCTORS.filter((d) => !query.trim() || `${d.name} ${d.specialty}`.toLowerCase().includes(query.toLowerCase()));
  function book(name) {
    const select = document.getElementById("bookingSelect");
    if (select) select.value = name;
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  }
  return (
    <section id="doctors" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[.22em] text-teal-700">Our medical team</p>
          <h2 className="font-display text-4xl text-navy sm:text-5xl">Find your specialist.</h2>
        </div>
        <input
          id="doctorSearch"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search doctor or specialty"
          aria-label="Search doctor or specialty"
          className="w-full border border-slate-300 px-4 py-3 outline-none focus:border-teal-700 sm:w-80"
        />
      </div>
      <p className="mb-6 text-sm text-slate-500">{filtered.length} consultant{filtered.length === 1 ? "" : "s"} shown. Confirm OPD before visiting.</p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((d, i) => {
          const initials = d.name.replace("Dr. ", "").split(" ").slice(0, 2).map((w) => w[0]).join("");
          return (
            <Reveal key={d.name} delay={(i % 3) * 0.08}>
            <article className="flex h-full flex-col border border-slate-200 bg-white p-6">
              <div className="mb-4 flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-navy font-display text-xl text-white">{initials}</span>
                <div>
                  <h3 className="font-display text-lg leading-tight">{d.name}</h3>
                  <p className="text-sm font-semibold text-teal-700">{d.specialty}</p>
                </div>
              </div>
              <p className="flex-1 text-sm text-slate-500">{d.qualifications}</p>
              <p className="mt-3 text-sm font-medium text-slate-700">{d.timing}</p>
              <button onClick={() => book(d.name)} className="mt-4 w-full bg-navy py-3 text-sm font-semibold text-white transition hover:bg-teal-700">
                Book appointment
              </button>
            </article>
            </Reveal>
          );
        })}
      </div>
      <div className="mt-8 space-y-4">
        <aside className="flex flex-wrap items-center justify-between gap-4 border-l-4 border-red-700 bg-slate-50 p-5">
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-500">Visiting specialist</p>
            <h3 className="font-display mt-1 text-xl text-navy">Prof. Dr. Ihsan ul Haq, Pediatrics</h3>
            <p className="text-sm text-slate-600">MBBS (Khyber), FCPS (Peads), MCPS (Peads) · Professor / Consultant Pediatrician &amp; Neonatologist, Saidu Medical College / Saidu Teaching Hospital Swat</p>
            <p className="mt-1 text-sm text-slate-500">Advertised for Sunday, 13 December 2026, 9:30 AM to 5 PM. Date-specific clinic, please confirm before visiting.</p>
          </div>
          <a href="tel:+923468877806" className="bg-navy px-5 py-3 text-sm font-semibold text-white">Call reception</a>
        </aside>
        <aside className="flex flex-wrap items-center justify-between gap-4 border-l-4 border-red-700 bg-slate-50 p-5">
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-500">Visiting specialist</p>
            <h3 className="font-display mt-1 text-xl text-navy">Prof. Dr. Sher Bahadur Khan, Cardiology</h3>
            <p className="text-sm text-slate-600">Professor of Cardiology Unit, Lady Reading Hospital (LRH), Peshawar</p>
            <p className="mt-1 text-sm text-slate-500">Advertised for Saturday &amp; Sunday, 15–16 August 2026, 9 AM to 6 PM. Date-specific clinic, please confirm before visiting.</p>
          </div>
          <a href="tel:+923468877806" className="bg-navy px-5 py-3 text-sm font-semibold text-white">Call reception</a>
        </aside>
      </div>
    </section>
  );
}
