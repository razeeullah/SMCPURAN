import Link from "next/link";
import { Icon } from "./UI";
import { appointmentFor } from "../data/hospital";

export default function Trust() {
  return (
    <section className="section wrap">
      <div className="section-head">
        <div>
          <p className="eyebrow">Verified credentials &amp; news</p>
          <h2>Patient Trust &amp; Transparency</h2>
        </div>
        <Link href="/resources" className="view-all-link">
          View All <Icon type="arrow" size={16} />
        </Link>
      </div>

      <div className="grid-3">
        <article className="trust-card trust-card-navy">
          <p className="eyebrow" style={{ marginBottom: 0 }}>
            In the news
          </p>
          <h3>Quintuplets born at Shifa Medical Complex</h3>
          <p>
            On 1 November 2026, Dawn reported that a woman gave birth to five babies—three boys and two girls—at Shifa Medical Complex in Banglay, Puran. Mother and babies were in good health.
          </p>
          <a
            className="card-link"
            href="https://www.dawn.com/news/2041262"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read the Dawn report, 1 Nov 2026 <Icon type="external" size={15} />
          </a>
        </article>

        <article className="trust-card">
          <p className="eyebrow" style={{ marginBottom: 0 }}>
            Licensed
          </p>
          <h3>KP Health Care Commission licensed</h3>
          <p>
            Shifa Medical Complex, Mingora Road, Bingalai, Puran, Shangla. Licensed hospital, 30 beds, licence 01-00129/26, active until 3 Feb 2029.
          </p>
          <Link className="card-link" href="/contact">
            Contact reception <Icon type="arrow" size={15} />
          </Link>
        </article>

        <article className="trust-card">
          <p className="eyebrow" style={{ marginBottom: 0 }}>
            Patient support
          </p>
          <h3>Sehat Card Plus counter</h3>
          <p>
            A dedicated Sehat Card Plus facilitation counter in the hospital. Contact reception to confirm eligibility, documentation, and covered services.
          </p>
          <a
            className="card-link"
            href={appointmentFor("Sehat Card Plus information")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ask about Sehat Card <Icon type="arrow" size={15} />
          </a>
        </article>
      </div>
    </section>
  );
}
