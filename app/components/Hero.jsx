import Image from "next/image";
import Link from "next/link";
import { whatsappLink } from "../data/hospital";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-bg">
        <Image
          src="/images/hero.webp"
          alt="Shifa Medical Complex entrance in Puran, Shangla"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="cover"
        />
      </div>

      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">Puran, Shangla · Est. 2023</p>
          <h1>Care close to home.</h1>
          <p className="lede">
            Your health is our priority. Specialist consultations, diagnostics, and 24/7 emergency care for our community.
          </p>

          <div className="actions">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Book Appointment
            </a>
            <Link href="/departments" className="btn btn-secondary">
              Our Services
            </Link>
            <Link href="/scroll-world" className="btn hero-tour-btn">
              3D Video Tour →
            </Link>
          </div>
        </div>

        <div className="hero-stats-grid" aria-label="Hospital highlights">
          <div className="hero-stat-item">
            <strong>2023</strong>
            <span>Established</span>
          </div>
          <div className="hero-stat-item">
            <strong>30</strong>
            <span>Licensed Beds</span>
          </div>
          <div className="hero-stat-item">
            <strong>24/7</strong>
            <span>Emergency &amp; Lab</span>
          </div>
          <div className="hero-stat-item">
            <strong>Sehat Card</strong>
            <span>Plus Counter</span>
          </div>
        </div>
      </div>
    </section>
  );
}
