"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CONTACT, SERVICES } from "../data/hospital";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isTour = pathname === "/scroll-world";
  return (
    <>
      <div className="bg-navy text-white text-xs sm:text-sm">
        <div className="mx-auto flex max-w-7xl justify-between gap-4 px-4 py-2.5 sm:px-6">
          <span className="font-semibold">
            24/7 Emergency:{" "}
            <a className="underline underline-offset-2" href={CONTACT.phoneHref}>
              {CONTACT.phoneDisplay}
            </a>
          </span>
          <span className="hidden text-slate-300 sm:block">Puran, Shangla, Khyber Pakhtunkhwa</span>
          <a className="underline underline-offset-2" href={CONTACT.facebook} target="_blank" rel="noopener noreferrer">
            Facebook
          </a>
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/images/logo.jpg" alt="Shifa Medical Complex logo" width={44} height={44} className="h-11 w-11 rounded-full border border-slate-200 bg-white object-contain" />
            <span className="leading-tight">
              <b className="block text-base text-navy sm:text-lg">Shifa Medical Complex</b>
              <small className="block text-[10px] uppercase tracking-[.2em] text-slate-500">Puran, Shangla</small>
            </span>
          </Link>
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 text-sm font-semibold text-slate-700 lg:flex">
            <div className="group relative">
              <button type="button" className="py-2">Departments</button>
              <div className="absolute left-0 top-full z-50 hidden w-[520px] border border-slate-200 bg-white p-6 shadow-xl group-hover:block group-focus-within:block">
                <div className="grid grid-cols-2 gap-3 text-sm font-normal">
                  {SERVICES.slice(0, 8).map((s) => (
                    <Link key={s.name} href="/#services" className="block py-1">
                      <b className="block text-navy">{s.name}</b>
                      <span className="text-xs text-slate-500">{s.description}</span>
                    </Link>
                  ))}
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
                  <span className="text-sm text-slate-500">Emergency open 24/7</span>
                  <Link href="/#booking" className="bg-navy px-4 py-2 text-sm font-semibold text-white">
                    Book appointment
                  </Link>
                </div>
              </div>
            </div>
            <Link href="/#services">Services</Link>
            <Link href="/#doctors">Doctors</Link>
            <Link href="/#facilities">Facilities</Link>
            <Link href="/scroll-world" className={isTour ? "text-teal-700 underline underline-offset-4" : "transition hover:text-teal-700"}>Scroll tour</Link>
            <Link href="/#patient-guide">Patient Guide</Link>
            <Link href="/#contact">Contact</Link>
          </nav>
          <Link href="/#booking" className="hidden bg-navy px-5 py-3 text-sm font-semibold text-white sm:inline-block">
            Book appointment
          </Link>
          <button
            className="border border-slate-300 px-3 py-2 text-sm font-semibold lg:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
          >
            Menu
          </button>
        </div>
        {open && (
          <div className="space-y-3 border-t border-slate-200 px-6 py-4 text-sm font-semibold lg:hidden">
            <Link className="block" href="/#services" onClick={() => setOpen(false)}>Services</Link>
            <Link className="block" href="/#doctors" onClick={() => setOpen(false)}>Doctors</Link>
            <Link className="block" href="/#facilities" onClick={() => setOpen(false)}>Facilities</Link>
            <Link className="block" href="/scroll-world" onClick={() => setOpen(false)}>Scroll tour</Link>
            <Link className="block" href="/#patient-guide" onClick={() => setOpen(false)}>Patient Guide</Link>
            <Link className="block" href="/#booking" onClick={() => setOpen(false)}>Book appointment</Link>
            <Link className="block" href="/#contact" onClick={() => setOpen(false)}>Contact</Link>
          </div>
        )}
      </header>
    </>
  );
}
