"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Trust() {
  const [showLicence, setShowLicence] = useState(false);

  return (
    <section className="mx-auto grid max-w-7xl gap-5 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-3">
      <div className="bg-navy p-8 text-white">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[.22em] text-teal-200">In the news</p>
        <h3 className="font-display text-2xl leading-snug">Quintuplets born at Shifa Medical Complex</h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          On 1 November 2026, Dawn reported that a woman gave birth to five babies, three boys and two girls, at Shifa Medical Complex in Banglay, Puran. Mother and babies were in good health.
        </p>
        <a className="mt-5 inline-block text-sm font-semibold underline underline-offset-4" href="https://www.dawn.com/news/2041262">Read the Dawn report, 1 Nov 2026</a>
      </div>
      <div className="border border-slate-200 p-8">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[.22em] text-teal-700">Licensed</p>
        <h3 className="font-display text-2xl leading-snug text-navy">KP Health Care Commission licensed</h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-500">
          Shifa Medical Complex, Mingora Road, Bingalai, Puran, Shangla. Category II-B hospital qualified for Full Licence (Minimum Service Delivery Standards compliant, ref. HCC/HO/R/10593, 13 Feb 2026), 30 beds, licence 01-00129/26, active until 3 Feb 2029.
        </p>
        <button
          type="button"
          onClick={() => setShowLicence(true)}
          className="mt-4 block w-full overflow-hidden border border-slate-200 text-left transition hover:border-teal-700"
        >
          <Image
            src="/images/kp-hcc-licence.jpg"
            alt="Khyber Pakhtunkhwa Health Care Commission licensing assessment letter for Shifa Medical Complex"
            width={600}
            height={750}
            className="h-44 w-full object-cover object-top"
          />
          <span className="block bg-slate-50 px-3 py-2 text-xs font-semibold text-teal-700 underline underline-offset-4">
            View full licence document
          </span>
        </button>
      </div>
      <div className="border border-slate-200 p-8">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[.22em] text-teal-700">Patient support</p>
        <h3 className="font-display text-2xl leading-snug text-navy">Sehat Card Plus counter</h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-500">
          A dedicated Sehat Card Plus counter in the hospital. Contact reception to ask about eligibility, documentation and covered services. Coverage must be confirmed.
        </p>
        <Link className="mt-5 inline-block text-sm font-semibold text-teal-700 underline underline-offset-4" href="#booking">Ask about Sehat Card</Link>
      </div>

      {showLicence && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="KP Health Care Commission Licence Document"
          onClick={() => setShowLicence(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/80 p-4 backdrop-blur-sm"
        >
          <div onClick={(e) => e.stopPropagation()} className="relative max-h-[90vh] max-w-2xl overflow-auto bg-white p-3 shadow-2xl">
            <div className="mb-2 flex items-center justify-between gap-4 px-1">
              <p className="text-sm font-semibold text-navy">KP Health Care Commission — Assessment Report for Licensing (No. HCC/HO/R/10593)</p>
              <button
                type="button"
                onClick={() => setShowLicence(false)}
                className="bg-navy px-3 py-1 text-xs font-semibold text-white hover:bg-teal-700"
              >
                Close
              </button>
            </div>
            <Image
              src="/images/kp-hcc-licence.jpg"
              alt="Khyber Pakhtunkhwa Health Care Commission licensing assessment letter for Shifa Medical Complex"
              width={900}
              height={1150}
              className="h-auto w-full"
            />
          </div>
        </div>
      )}
    </section>
  );
}
