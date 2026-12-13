import Image from "next/image";
import Link from "next/link";
import { GALLERY } from "../data/hospital";
import { Reveal } from "./motion";

export default function Facilities() {
  return (
    <section id="facilities" className="border-y border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <Reveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[.22em] text-teal-700">Inside our hospital</p>
              <h2 className="font-display text-4xl text-navy sm:text-5xl">See where care happens.</h2>
            </div>
            <Link
              href="/scroll-world"
              className="border border-navy bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-700 hover:border-teal-700"
            >
              Launch interactive video tour →
            </Link>
          </div>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GALLERY.map((g, i) => (
            <Reveal key={g.src} delay={(i % 4) * 0.08} from="scale">
              <figure className="group h-full overflow-hidden border border-slate-200">
                <div className="overflow-hidden">
                  <Image
                    src={g.src}
                    alt={`${g.caption} at Shifa Medical Complex`}
                    width={800}
                    height={500}
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="h-56 w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <figcaption className="bg-white p-3 text-sm font-medium">{g.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1}>
          <p className="mt-6 text-sm text-slate-500">Images show actual hospital facilities, not necessarily specialty-specific treatment rooms.</p>
        </Reveal>
      </div>
    </section>
  );
}
