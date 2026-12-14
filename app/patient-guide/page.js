import { PageIntro, pageMeta, AppointmentCTA } from "../components/UI";
import PatientGuide from "../components/PatientGuide";

export const metadata = pageMeta(
  "Patient guide",
  "Prepare for your visit to Shifa Medical Complex, Puran, Shangla.",
  "/patient-guide"
);

export default function PatientGuidePage() {
  return (
    <>
      <PageIntro
        title="Plan your visit."
        eyebrow="Patient guide"
        description="A practical four-step guide to preparing for your outpatient consultation or hospital visit."
      />
      <section className="wrap section">
        <PatientGuide />
      </section>
      <AppointmentCTA />
    </>
  );
}
