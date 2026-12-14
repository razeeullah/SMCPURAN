import { PageIntro, pageMeta, AppointmentCTA } from "../components/UI";
import { ServiceGrid } from "../components/Services";

export const metadata = pageMeta(
  "Departments & medical services",
  "Explore medical specialties and diagnostic services at Shifa Medical Complex in Puran, Shangla.",
  "/departments"
);

export default function DepartmentsPage() {
  return (
    <>
      <PageIntro
        title="Departments & specialties"
        eyebrow="Our services"
        description="Explore the medical and diagnostic services listed by Shifa Medical Complex. Confirm current availability with reception."
      />
      <section className="wrap section">
        <ServiceGrid />
      </section>
      <AppointmentCTA />
    </>
  );
}
