import Link from "next/link";
import { CONTACT, SERVICES, mapUrl, slug } from "../data/hospital";

export default function Footer() {
  const footerServices = SERVICES.slice(0, 6);

  return (
    <footer id="contact" className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link href="/" className="footer-brand-title">
              Shifa Medical Complex
            </Link>
            <p>
              Your health is our priority. Specialist consultations, diagnostics, inpatient and outpatient care in Puran, Shangla.
            </p>
            <p className="footer-emergency-note">Emergency open 24/7</p>
          </div>

          <div>
            <h3>Services</h3>
            {footerServices.map((s) => (
              <Link key={s.name} href={`/departments/${slug(s.name)}`}>
                {s.name}
              </Link>
            ))}
          </div>

          <div>
            <h3>Patients</h3>
            <Link href="/appointments">Book appointment</Link>
            <Link href="/doctors">Find a doctor</Link>
            <Link href="/patient-guide">Patient guide</Link>
            <Link href="/facilities">Facilities</Link>
            <Link href="/scroll-world">Scroll tour</Link>
          </div>

          <div>
            <h3>Contact</h3>
            <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="footer-address">
              {CONTACT.address}
            </a>
            <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
          </div>
        </div>

        <p className="wordmark" aria-hidden="true">
          SHIFA MEDICAL COMPLEX
        </p>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Shifa Medical Complex Puran</span>
          <div className="footer-bottom-links">
            <span>
              Verify credentials, OPD, licensing and services before relying on this site.
            </span>
            <Link href="/privacy">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
