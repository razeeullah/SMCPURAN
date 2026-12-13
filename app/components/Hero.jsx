"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BlurReveal, TextRotate, WordFadeIn, useHeroScale } from "./motion";

export default function Hero() {
  const [query, setQuery] = useState("");
  const { ref, scale, opacity } = useHeroScale();
  function search(e) {
    e.preventDefault();
    const input = document.getElementById("doctorSearch");
    if (input) {
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
      setter.call(input, query);
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }
    document.getElementById("doctors")?.scrollIntoView({ behavior: "smooth" });
  }
  return (
    <section id="top" ref={ref} className="relative overflow-hidden bg-navy text-white">
      <motion.div style={{ scale }} className="absolute inset-0">
        <Image src="/images/hero.webp" alt="Shifa Medical Complex entrance in the mountains of Shangla" fill priority className="object-cover" />
      </motion.div>
      <motion.div style={{ opacity }} className="absolute inset-0 bg-navy" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/20" />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[.22em] text-teal-200">Specialist healthcare in Puran, Shangla</p>
        <h1 className="font-display max-w-3xl text-5xl leading-[.98] sm:text-7xl">
          <BlurReveal text="Care close" />
          <br />
          <BlurReveal text="to home." delay={0.35} />
        </h1>
        <p className="font-display mt-6 text-2xl text-slate-100">
          <WordFadeIn text="Your health is our priority." />
        </p>
        <p className="mt-4 max-w-xl leading-relaxed text-slate-300">
          Specialist care in{" "}
          <TextRotate
            words={["Cardiology", "Pediatrics", "Gynecology", "Surgery", "Emergency"]}
            className="font-semibold text-white"
          />
          {" "}— consultations, hospital care and diagnostic services for patients and families in our community. Established 2023.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="#booking" className="bg-red-700 px-6 py-3.5 font-semibold text-white hover:bg-red-800">Book appointment</Link>
          <Link href="#services" className="bg-white px-6 py-3.5 font-semibold text-navy">Our services</Link>
          <Link href="/scroll-world" className="border border-white/40 bg-white/10 px-6 py-3.5 font-semibold text-white backdrop-blur transition hover:bg-white/20">Virtual video tour →</Link>
        </div>
        <form onSubmit={search} className="mt-10 flex max-w-xl gap-2 border border-white/20 bg-white/10 p-2 backdrop-blur">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a doctor or specialty"
            aria-label="Search a doctor or specialty"
            className="min-w-0 flex-1 bg-transparent px-3 py-2 text-white outline-none placeholder:text-slate-300"
          />
          <button type="submit" className="shrink-0 bg-white px-5 py-2 font-semibold text-navy">Search</button>
        </form>
        <p className="mt-3 text-xs text-slate-300">Popular: Cardiology, Pediatrics, Gynecology, Laboratory</p>
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/20 pt-6 text-sm">
          <span><b className="font-display block text-2xl">2023</b>Established</span>
          <span><b className="font-display block text-2xl">10,000+</b>Patients served</span>
          <span><b className="font-display block text-2xl">30</b>Licensed beds</span>
          <span><b className="font-display block text-2xl">24/7</b>Emergency</span>
        </div>
      </div>
    </section>
  );
}
