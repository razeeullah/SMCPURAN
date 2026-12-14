import { PageIntro, pageMeta, AppointmentCTA } from "../components/UI";
import Facilities from "../components/Facilities";

export const metadata = pageMeta(
  "Hospital facilities",
  "Explore Shifa Medical Complex facilities and original hospital photographs in Puran, Shangla.",
  "/facilities"
);

export default function FacilitiesPage() {
  return (
    <>
      <PageIntro
        title="Hospital facilities"
        eyebrow="Inside the hospital"
        description="Explore the clinical facilities, diagnostic services, and authentic hospital photographs at Shifa Medical Complex."
      />
      <Facilities full />
      <AppointmentCTA />
    </>
  );
}
