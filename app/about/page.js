import Image from "next/image";
import { PageIntro, pageMeta, AppointmentCTA } from "../components/UI";
import Trust from "../components/Trust";

export const metadata = pageMeta(
  "About the hospital",
  "Learn about Shifa Medical Complex (SMC Puran), established in 2023 in Puran, Shangla, and its specialist, emergency, and diagnostic services.",
  "/about"
);

export default function AboutPage() {
  return (
    <>
      <PageIntro
        title="Healthcare rooted in community."
        eyebrow="About Shifa Medical Complex"
        description="Established in 2023, Shifa Medical Complex serves patients and families across Puran and Shangla with specialist consultations, diagnostics, and 24/7 emergency care."
      />

      <section className="wrap section split">
        <Image
          src="/images/reception.webp"
          alt="Main reception desk at Shifa Medical Complex, Puran"
          width={1000}
          height={700}
          sizes="(max-width: 780px) 100vw, 50vw"
          className="rounded-photo"
        />
        <div>
          <p className="eyebrow">Your health is our priority</p>
          <h2>Specialist services, closer to home.</h2>
          <p>
            Shifa Medical Complex brings outpatient specialist clinics, 24/7 emergency response, modern operation theaters, ICU, NICU, and diagnostic laboratory services together on Main Mingora Road in Aloch Puran.
          </p>
          <p>
            Our reception team helps patients and families confirm current consultant OPD schedules, Sehat Card Plus facilitation, and preparation before visiting.
          </p>
        </div>
      </section>

      <Trust />
      <AppointmentCTA />
    </>
  );
}

