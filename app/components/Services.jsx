"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CONTACT, SERVICES } from "../data/hospital";
import { Reveal } from "./motion";

const DIAGNOSTICS_NAMES = new Set(["Diagnostics", "Laboratory", "ECG", "X-ray"]);
const SURGERY_NAMES = new Set(["Operation theater", "General & laparoscopic surgery"]);

function getCategory(name) {
  if (DIAGNOSTICS_NAMES.has(name)) return "Diagnostics & Lab";
  if (SURGERY_NAMES.has(name)) return "Surgery & OT";
  return "Specialist Clinics";
}

function getBadgeText(name) {
  if (name === "Laboratory") return "24/7";
  if (name === "Neurology") return "Visiting";
  return getCategory(name);
}

const CATEGORIES = ["All", "Specialist Clinics", "Diagnostics & Lab", "Surgery & OT"];

export default function Services() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");

  const categoryCounts = useMemo(() => {
    const counts = { All: SERVICES.length };
    SERVICES.forEach((s) => {
      const cat = getCategory(s.name);
      counts[cat] = (counts[cat] || 0) + 1;
    });
    return counts;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICES.filter((s) => {
      const cat = getCategory(s.name);
      const matchesCat = selectedCategory === "All" || cat === selectedCategory;
      const matchesQuery = !q || `${s.name} ${s.description} ${cat}`.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query]);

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
    <section id="services" className="border-y border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <Reveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[.22em] text-teal-700">
                Medical expertise
              </p>
              <h2 className="font-display text-4xl text-navy sm:text-5xl">
                Care for every stage of life.
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-slate-500 sm:text-base">
                Explore the hospital&apos;s {SERVICES.length} specialties and diagnostic services.
                Please confirm current availability before visiting.
              </p>
            </div>

            <div className="relative w-full sm:w-80">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter services (e.g. X-ray, Cardiology)..."
                aria-label="Filter medical services"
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

        {/* Category filter tabs */}
        <div
          role="tablist"
          aria-label="Filter services by category"
          className="mb-6 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`border px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "border-navy bg-navy text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-teal-700 hover:text-navy"
                }`}
              >
                {cat}{" "}
                <span className={active ? "text-teal-300" : "text-slate-400"}>
                  ({categoryCounts[cat] || 0})
                </span>
              </button>
            );
          })}
        </div>

        <p className="mb-6 text-xs font-medium uppercase tracking-[.14em] text-slate-500">
          Showing {filtered.length} of {SERVICES.length} services
        </p>

        {filtered.length === 0 ? (
          <div className="border border-slate-200 bg-white p-10 text-center">
            <p className="font-display text-xl text-navy">No matching service found.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("All");
              }}
              className="mt-4 bg-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((s, idx) => {
              const badge = getBadgeText(s.name);
              const is247 = s.name === "Laboratory";
              const isVisiting = s.name === "Neurology";

              return (
                <article
                  key={s.name}
                  className="group flex h-full flex-col border border-slate-200 bg-white p-6 transition hover:border-teal-700 hover:shadow-md"
                >
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold text-slate-400">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
                        is247
                          ? "border-teal-200 bg-teal-50 text-teal-800"
                          : isVisiting
                            ? "border-amber-200 bg-amber-50 text-amber-800"
                            : "border-slate-200 bg-slate-50 text-slate-600"
                      }`}
                    >
                      {badge}
                    </span>
                  </div>

                  <h3 className="font-display text-xl text-navy">{s.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500">
                    {s.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => book(s.name)}
                      className="text-sm font-semibold text-teal-700 transition hover:text-navy"
                    >
                      Book this service →
                    </button>
                    <a
                      href={CONTACT.phoneHref}
                      aria-label={`Confirm ${s.name} availability with reception`}
                      className="text-xs font-semibold text-slate-500 underline underline-offset-4 hover:text-navy"
                    >
                      Confirm
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <aside className="mt-8 flex flex-wrap items-center justify-between gap-4 border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-600">
            <b className="text-navy">Also available:</b> ICU, NICU, X-ray and 24/7 laboratory.
            Confirm current availability with reception before visiting.
          </p>
          <a
            href={CONTACT.phoneHref}
            className="bg-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700"
          >
            Call {CONTACT.phoneDisplay}
          </a>
        </aside>
      </div>
    </section>
  );
}
