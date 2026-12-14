import { PageIntro, pageMeta, AppointmentCTA } from "../components/UI";
import { DoctorDirectory } from "../components/Doctors";

export const metadata = pageMeta(
  "Find a doctor in Puran",
  "Browse consultant names, specialties, qualifications and appointment information at Shifa Medical Complex, Puran, Shangla.",
  "/doctors"
);

export default async function DoctorsPage({ searchParams }) {
  const p = await searchParams;
  return (
    <>
      <PageIntro
        title="Find your specialist."
        eyebrow="Doctors directory"
        description="Search our listed consultants. Hospital reception must confirm OPD timings and availability before your visit."
      />
      <section className="wrap section">
        <DoctorDirectory
          key={JSON.stringify(p)}
          initialQuery={typeof p.q === "string" ? p.q : ""}
          initialSpecialty={typeof p.specialty === "string" ? p.specialty : ""}
        />
      </section>
      <AppointmentCTA />
    </>
  );
}
