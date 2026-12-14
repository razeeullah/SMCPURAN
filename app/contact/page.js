import { PageIntro, pageMeta, Action, Icon } from "../components/UI";
import { CONTACT, mapEmbedUrl, mapUrl, whatsappLink } from "../data/hospital";
import Emergency from "../components/Emergency";

export const metadata = pageMeta(
  "Contact & location",
  "Contact reception or find Shifa Medical Complex on Main Mingora Road, Bangalai, Aloch Puran, Shangla.",
  "/contact"
);

export default function ContactPage() {
  return (
    <>
      <PageIntro
        title="Get in touch."
        eyebrow="Contact & location"
        description="Contact hospital reception for appointment inquiries, OPD timings, and directions to Shifa Medical Complex."
      />

      <section className="wrap section">
        <div className="booking-grid">
          <article className="booking-form">
            <h2>Contact reception</h2>
            <p>
              <Icon type="phone" size={18} />
              <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a> (Reception &amp; 24/7 Emergency)
            </p>
            <p>
              Email: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </p>
            <div className="actions" style={{ marginTop: "8px" }}>
              <Action href={whatsappLink()}>Message on WhatsApp</Action>
            </div>
            <a
              className="card-link"
              href={CONTACT.facebook}
              target="_blank"
              rel="noopener noreferrer"
            >
              Hospital Facebook page <Icon type="external" size={16} />
            </a>
          </article>

          <article className="booking-form">
            <h2>Visit the hospital</h2>
            <p>{CONTACT.address}, Pakistan.</p>
            <p>
              Use Google Maps to view directions to Main Mingora Road, Aloch Puran. Please confirm the exact entrance or OPD schedule with reception before travelling.
            </p>
            <div className="actions" style={{ marginTop: "8px" }}>
              <Action href={mapUrl} secondary>
                Open Google Maps
              </Action>
            </div>
          </article>
        </div>

        <div className="map-frame-wrap">
          <iframe
            className="map-frame"
            src={mapEmbedUrl}
            title="Map showing Shifa Medical Complex on Main Mingora Road, Aloch Puran, Shangla"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>

      <Emergency />
    </>
  );
}
