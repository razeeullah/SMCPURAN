"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CONTACT, DOCTORS } from "../data/hospital";
import { Reveal } from "./motion";

function getInitials(name) {
  return name
    .replace(/^Dr\.\s+/i, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function isFixedSchedule(timing) {
  return /^(Daily|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/i.test(timing);
}

function formatQualifications(raw) {
  const cleaned = raw.replace(/\s*—\s*spelling\/credentials to confirm/i, "").trim();
  const needsConfirm = /spelling\/credentials to confirm/i.test(raw);
  return { cleaned, needsConfirm };
}

export default function Doctors() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");

  const specialties = useMemo(() => {
    const counts = new Map();
    DOCTORS.forEach((d) => {
      counts.set(d.specialty, (counts.get(d.specialty) || 0) + 1);
    });
    return [
      { label: "All", count: DOCTORS.length },
      ...Array.from(counts.entries()).map(([label, count]) => ({ label, count })),
    ];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DOCTORS.filter((d) => {
      const matchesSpec = selectedSpecialty === "All" || d.specialty === selectedSpecialty;
      const matchesQuery =
        !q ||
        `${d.name} ${d.specialty} ${d.qualifications} ${d.timing}`.toLowerCase().includes(q);
      return matchesSpec && matchesQuery;
    });
  }, [query, selectedSpecialty]);

  function book(name) {
    const select = document.getElementById("bookingSelect");
    if (select) {
      select.value = name;
      document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    try {
      sessionStorage.setItem("shifaSelectedDoctor", name);
    } catch {}
    router.push("/#booking");
  }

  return (
    <section id="doctors" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
      <Reveal>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[.22em] text-teal-700">
              Our medical team
            </p>
            <h2 className="font-display text-4xl text-navy sm:text-5xl">Find your specialist.</h2>
            <p className="mt-3 max-w-2xl text-sm text-slate-500 sm:text-base">
              {DOCTORS.length} consultants listed across {specialties.length - 1} specialties.
              Confirm OPD timings with reception before visiting.
            </p>
          </div>

          <div className="relative w-full sm:w-80">
            <input
              id="doctorSearch"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search doctor, specialty, or day..."
              aria-label="Search doctor or specialty"
              className="w-full border border-slate-300 bg-white px-4 py-3 pr-16 text-sm outline-none transition focus:border-teal-700"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-500 hover:text-navy"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </Reveal>

      {/* Specialty filter pills */}
      <div
        role="tablist"
        aria-label="Filter specialists by department"
        className="mb-6 flex flex-wrap gap-2"
      >
        {specialties.map((s) => {
          const active = selectedSpecialty === s.label;
          return (
            <button
              key={s.label}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedSpecialty(s.label)}
              className={`border px-3.5 py-1.5 text-xs font-semibold transition ${
                active
                  ? "border-navy bg-navy text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-teal-700 hover:text-navy"
              }`}
            >
              {s.label} <span className={active ? "text-teal-300" : "text-slate-400"}>({s.count})</span>
            </button>
          );
        })}
      </div>

      <p className="mb-6 text-xs font-medium uppercase tracking-[.14em] text-slate-500">
        Showing {filtered.length} of {DOCTORS.length} consultant{DOCTORS.length === 1 ? "" : "s"}
      </p>

      {filtered.length === 0 ? (
        <div className="border border-slate-200 bg-slate-50 p-10 text-center">
          <p className="font-display text-xl text-navy">No matching specialist found.</p>
          <p className="mt-2 text-sm text-slate-500">
            Try clearing your search or selecting &ldquo;All&rdquo; specialties.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedSpecialty("All");
            }}
            className="mt-5 bg-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((d) => {
            const initials = getInitials(d.name);
            const scheduled = isFixedSchedule(d.timing);
            const { cleaned, needsConfirm } = formatQualifications(d.qualifications);

            return (
              <article
                key={d.name}
                className="group flex h-full flex-col border border-slate-200 bg-white p-6 transition hover:border-teal-700 hover:shadow-md"
              >
                <div className="mb-4 flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="font-display flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy text-base font-semibold text-white transition group-hover:bg-teal-700"
                  >
                    {initials}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg leading-snug text-navy">{d.name}</h3>
                    <span className="mt-1 inline-block border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-800">
                      {d.specialty}
                    </span>
                  </div>
                </div>

                <div className="flex-1">
                  <p className="text-sm leading-relaxed text-slate-600">{cleaned}</p>
                  {needsConfirm && (
                    <p className="mt-1.5 text-xs text-slate-400">
                      Spelling &amp; credentials to confirm with reception
                    </p>
                  )}
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3.5 text-sm font-medium text-slate-700">
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 shrink-0 rounded-full ${
                      scheduled ? "bg-teal-600" : "bg-amber-500"
                    }`}
                  />
                  <span>{d.timing}</span>
                </div>

                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={() => book(d.name)}
                    className="flex-1 bg-navy py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700"
                  >
                    Book appointment
                  </button>
                  <a
                    href={CONTACT.phoneHref}
                    aria-label={`Call reception about ${d.name}`}
                    className="border border-slate-300 px-3.5 py-2.5 text-sm font-semibold text-navy transition hover:border-navy hover:bg-slate-50"
                  >
                    Call
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <Reveal delay={0.1}>
        <aside className="mt-8 flex flex-wrap items-center justify-between gap-4 border-l-4 border-red-700 bg-slate-50 p-5">
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-500">Visiting specialist</p>
            <h3 className="font-display mt-1 text-xl text-navy">
              Prof. Dr. Ehsan ul Haq, Pediatrics
            </h3>
            <p className="text-sm text-slate-500">
              Advertised for Sunday, 13 December 2026, 9:30 AM to 5 PM. Date-specific clinic, please
              confirm before visiting.
            </p>
          </div>
          <a
            href={CONTACT.phoneHref}
            className="bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
          >
            Call reception
          </a>
        </aside>
      </Reveal>
    </section>
  );
}
