"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CONTACT, DOCTORS, SERVICES, TIME_SLOTS } from "../data/hospital";
import { Parallax, Reveal } from "./motion";

export default function Booking() {
  const [time, setTime] = useState("");
  const [status, setStatus] = useState("");
  const dateRef = useRef(null);
  useEffect(() => {
    if (dateRef.current) {
      dateRef.current.min = new Date().toISOString().slice(0, 10);
    }
    try {
      const preselected = sessionStorage.getItem("shifaSelectedDoctor");
      if (preselected) {
        const select = document.getElementById("bookingSelect");
        if (select) select.value = preselected;
        sessionStorage.removeItem("shifaSelectedDoctor");
      }
    } catch {}
  }, []);

  function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg =
      "Hello Shifa Medical Complex reception,%0A%0AI would like to book an appointment.%0AName: " +
      encodeURIComponent(f.get("patient")) +
      "%0APhone: " + encodeURIComponent(f.get("phone")) +
      "%0ASpecialty / doctor: " + encodeURIComponent(f.get("specialty")) +
      "%0ADate: " + encodeURIComponent(f.get("date")) +
      "%0ATime: " + encodeURIComponent(f.get("time")) +
      "%0AReason: " + encodeURIComponent(f.get("notes") || "-") +
      "%0A%0APlease confirm availability.";
    setStatus("Opening WhatsApp, please press send to complete your booking. Staff must confirm your appointment.");
    window.open(`https://wa.me/${CONTACT.whatsappNumber}?text=${msg}`, "_blank");
  }

  return (
    <section id="booking" className="border-y border-slate-200 bg-slate-50">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2">
        <Reveal from="left">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[.22em] text-teal-700">Book an appointment</p>
          <h2 className="font-display text-4xl leading-tight text-navy sm:text-5xl">Book online in under a minute.</h2>
          <ul className="mt-8 space-y-4 text-slate-600">
            <li className="flex gap-3"><span className="font-bold text-teal-700">✓</span> Choose a specialty, doctor, date and time slot</li>
            <li className="flex gap-3"><span className="font-bold text-teal-700">✓</span> Your booking is sent on WhatsApp to reception</li>
            <li className="flex gap-3"><span className="font-bold text-teal-700">✓</span> Staff confirm your appointment, it is not confirmed by the form alone</li>
            <li className="flex gap-3"><span className="font-bold text-teal-700">✓</span> For urgent needs, call {CONTACT.phoneDisplay}, do not use this form</li>
          </ul>
          <div className="mt-8 overflow-hidden border border-slate-200">
            <Parallax amount={14}>
              <Image src="/images/hero.webp" alt="Shifa Medical Complex building and entrance in Puran, Shangla" width={1200} height={600} sizes="(min-width: 1024px) 50vw, 100vw" className="h-64 w-full scale-110 object-cover" />
            </Parallax>
          </div>
        </div>
        </Reveal>
        <Reveal from="right" delay={0.12}>
        <form onSubmit={submit} className="h-full border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <label className="mb-1 block text-sm font-semibold">Your name
            <input name="patient" required maxLength={100} className="mt-1 w-full border border-slate-300 px-4 py-3 font-normal outline-none focus:border-teal-700" />
          </label>
          <label className="mb-1 mt-4 block text-sm font-semibold">Phone number
            <input name="phone" type="tel" required maxLength={30} className="mt-1 w-full border border-slate-300 px-4 py-3 font-normal outline-none focus:border-teal-700" />
          </label>
          <label className="mb-1 mt-4 block text-sm font-semibold">Specialty or doctor
            <select name="specialty" id="bookingSelect" required defaultValue="" className="mt-1 w-full border border-slate-300 px-4 py-3 font-normal outline-none focus:border-teal-700">
              <option value="" disabled>Please select</option>
              {SERVICES.map((s) => <option key={s.name} value={s.name}>{s.name}</option>)}
              {DOCTORS.map((d) => <option key={d.name} value={d.name}>{d.name}</option>)}
            </select>
          </label>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <label className="block text-sm font-semibold">Preferred date
              <input ref={dateRef} name="date" type="date" required className="mt-1 w-full border border-slate-300 px-4 py-3 font-normal outline-none focus:border-teal-700" />
            </label>
            <label className="block text-sm font-semibold">Preferred time
              <select name="time" value={time} onChange={(e) => setTime(e.target.value)} required className="mt-1 w-full border border-slate-300 px-4 py-3 font-normal outline-none focus:border-teal-700">
                <option value="" disabled>Select a slot</option>
                {TIME_SLOTS.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
          </div>
          <p className="mb-2 mt-5 text-sm font-semibold">Or pick a time slot</p>
          <div className="grid grid-cols-4 gap-2">
            {TIME_SLOTS.map((s) => (
              <button type="button" key={s} onClick={() => setTime(s)} className={`border px-1 py-2.5 text-[13px] font-semibold ${time === s ? "border-navy bg-navy text-white" : "border-slate-300 bg-white"}`}>
                {s}
              </button>
            ))}
          </div>
          <label className="mt-5 block text-sm font-semibold">Reason for visit (optional)
            <textarea name="notes" rows={3} maxLength={300} placeholder="Brief reason for visit" className="mt-1 w-full border border-slate-300 px-4 py-3 font-normal outline-none focus:border-teal-700" />
          </label>
          <button className="mt-6 w-full bg-red-700 py-3.5 font-semibold text-white hover:bg-red-800" type="submit">Send booking on WhatsApp</button>
          <p className="mt-4 text-sm text-slate-500">
            Does not submit or store data on this website. For urgent needs call <a className="font-semibold text-navy underline" href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>.
          </p>
          {status && <p className="mt-3 text-sm text-teal-700" role="status">{status}</p>}
        </form>
        </Reveal>
      </div>
    </section>
  );
}
