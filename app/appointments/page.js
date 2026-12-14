import { PageIntro, pageMeta } from "../components/UI";
import Booking from "../components/Booking";
import { DOCTORS, SERVICES } from "../data/hospital";

export const metadata = pageMeta(
  "Request an appointment",
  "Contact Shifa Medical Complex reception via WhatsApp to request an appointment in Puran, Shangla.",
  "/appointments"
);

export default async function AppointmentsPage({ searchParams }) {
  const p = await searchParams;
  const initial = [...DOCTORS, ...SERVICES].some((d) => d.name === p.doctor)
    ? p.doctor
    : "";

  return (
    <>
      <PageIntro
        title="Request an appointment."
        eyebrow="We are here to help"
        description="Send an appointment inquiry to reception through WhatsApp. Hospital staff must confirm your booking."
      />
      <section className="wrap section">
        <Booking initial={initial} />
      </section>
    </>
  );
}
