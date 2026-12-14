import Link from "next/link";
import { HOSPITAL } from "../data/hospital";
import { Icon, JsonLd, PageIntro, SectionHead, pageMeta } from "../components/UI";

export const metadata = pageMeta(
  "Health resources & hospital news",
  "Practical patient guidance, Sehat Card Plus information, and hospital news for visitors to Shifa Medical Complex, Puran.",
  "/resources"
);

export default function ResourcesPage() {
  return (
    <>
      <PageIntro
        title="Resources for patients."
        eyebrow="Information & updates"
        description="Practical visit preparation, facility guidance, and verified hospital news for families in Puran and Shangla."
      />

      <section className="wrap section">
        <SectionHead
          eyebrow="Useful information"
          title="Prepare for your care"
          description="Everything you need to plan an outpatient consultation or inpatient visit."
        />

        <div className="grid-3">
          <article className="service-card">
            <span className="eyebrow" style={{ marginBottom: 0 }}>
              01 · Guide
            </span>
            <h3>Preparing for your visit</h3>
            <p>
              Learn what documents to bring (including CNIC and Sehat Card), how to confirm OPD timings, and what to ask during your consultation.
            </p>
            <Link className="card-link" href="/patient-guide">
              Read patient guide <Icon type="arrow" size={17} />
            </Link>
          </article>

          <article className="service-card">
            <span className="eyebrow" style={{ marginBottom: 0 }}>
              02 · Facilities
            </span>
            <h3>Facilities &amp; diagnostic services</h3>
            <p>
              Explore our 24/7 laboratory, digital X-ray, ICU, NICU, operation theater, and Sehat Card Plus facilitation counter.
            </p>
            <Link className="card-link" href="/facilities">
              Explore facilities <Icon type="arrow" size={17} />
            </Link>
          </article>

          <article className="service-card">
            <span className="eyebrow" style={{ marginBottom: 0 }}>
              03 · News
            </span>
            <h3>Hospital news: Quintuplets birth</h3>
            <p>
              Read the Dawn news report (1 November 2026) covering the delivery of quintuplets at Shifa Medical Complex in Banglay, Puran.
            </p>
            <a
              className="card-link"
              href="https://www.dawn.com/news/2041262"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read Dawn report <Icon type="external" size={16} />
            </a>
          </article>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Resources for patients at Shifa Medical Complex, Puran",
          description:
            "Practical visit preparation, facility guidance, and verified hospital news for visitors to Shifa Medical Complex.",
          url: `${HOSPITAL.siteUrl}/resources`,
          publisher: { "@id": `${HOSPITAL.siteUrl}/#hospital` },
        }}
      />
    </>
  );
}
