import Link from "next/link";
import { CONTACT } from "../data/hospital";

export default function Cta() {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6">
        <h2 className="font-display text-4xl sm:text-5xl">Need care now?</h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-300">Book an appointment online, or call reception for urgent help.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="#booking" className="bg-red-700 px-6 py-3.5 font-semibold text-white hover:bg-red-800">Book appointment</Link>
          <a href={CONTACT.phoneHref} className="bg-white px-6 py-3.5 font-semibold text-navy">Call {CONTACT.phoneDisplay}</a>
        </div>
      </div>
    </section>
  );
}
