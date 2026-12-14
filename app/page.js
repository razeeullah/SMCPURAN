import Hero from "./components/Hero";
import Services, { WhyChoose } from "./components/Services";
import Doctors from "./components/Doctors";
import Facilities from "./components/Facilities";
import Trust from "./components/Trust";
import Emergency from "./components/Emergency";
import { AppointmentCTA, pageMeta } from "./components/UI";

export const metadata = pageMeta(
  "Hospital in Puran, Shangla",
  "Shifa Medical Complex offers specialist consultations, 24/7 emergency care, diagnostics and inpatient services in Puran, Shangla. Contact reception for appointments.",
  "/"
);

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <WhyChoose />
      <Facilities />
      <Doctors />
      <Trust />
      <Emergency />
      <AppointmentCTA />
    </>
  );
}
