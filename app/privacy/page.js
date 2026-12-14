import { AppointmentCTA, PageIntro, pageMeta } from "../components/UI";
import { CONTACT } from "../data/hospital";

export const metadata = pageMeta(
  "Privacy information",
  "How the Shifa Medical Complex website appointment request handles information.",
  "/privacy"
);

export default function PrivacyPage() {
  return (
    <>
      <PageIntro
        title="Privacy information"
        eyebrow="Your information"
        description="Information about this website and its WhatsApp appointment inquiry flow."
      />

      <section className="wrap section">
        <div className="booking-grid">
          <div className="prose">
            <h2 style={{ marginTop: 0 }}>Appointment inquiries</h2>
            <p>
              The appointment form prepares a WhatsApp message locally from your selections. It does not submit those selections to a hospital server. You choose whether to send the message in WhatsApp.
            </p>
            <h2>External services</h2>
            <p>
              WhatsApp, Google Maps, and Facebook are third-party services and their own privacy terms apply when you open them. Do not send sensitive medical records, identity documents (such as CNIC), or payment information through the website form.
            </p>
            <h2>Questions</h2>
            <p>
              Contact reception at <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a> for questions about patient information and hospital privacy practices.
            </p>
          </div>

          <aside className="booking-form">
            <p className="eyebrow" style={{ marginBottom: 0 }}>
              Data &amp; safety notice
            </p>
            <h2>No server-side collection</h2>
            <p>
              This website does not store patient records, medical history, or form submissions in a database.
            </p>
            <p className="notice">
              For urgent medical concerns, call reception directly at{" "}
              <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>.
            </p>
          </aside>
        </div>
      </section>

      <AppointmentCTA />
    </>
  );
}
