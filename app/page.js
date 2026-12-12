import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Services from "./components/Services";
import Doctors from "./components/Doctors";
import Facilities from "./components/Facilities";
import Trust from "./components/Trust";
import Booking from "./components/Booking";
import PatientGuide from "./components/PatientGuide";
import Cta from "./components/Cta";
import { ParallaxStrip, TrustMarquee } from "./components/motion";
import { SERVICES } from "./data/hospital";

export default function Home() {
  return (
    <>
      <Hero />
      <ParallaxStrip items={SERVICES.map((s) => s.name)} />
      <Stats />
      <Services />
      <Doctors />
      <TrustMarquee
        items={[
          "KP Health Care Commission licensed",
          "30 licensed beds",
          "Sehat Card Plus counter",
          "24/7 Emergency",
          "Established 2023",
          "10,000+ patients served",
        ]}
      />
      <Facilities />
      <Trust />
      <Booking />
      <PatientGuide />
      <Cta />
    </>
  );
}
