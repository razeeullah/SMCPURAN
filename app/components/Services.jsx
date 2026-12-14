import Image from "next/image";
import Link from "next/link";
import { SERVICES, slug } from "../data/hospital";
import { Icon } from "./UI";

const SPECIALTY_MEDIA = {
  Cardiology: {
    src: "/images/gallery-reception.webp",
    icon: "heart",
  },
  Pediatrics: {
    src: "/images/reception.webp",
    icon: "person",
  },
  "Gynecology & obstetrics": {
    src: "/images/gallery-emergency.webp",
    icon: "shield",
  },
  "General & laparoscopic surgery": {
    src: "/images/operation-theater.webp",
    icon: "plus",
  },
};

export function ServiceGrid({ items = SERVICES }) {
  return (
    <div className="grid-3">
      {items.map((service) => (
        <Link
          className="service-card"
          key={service.name}
          href={`/departments/${slug(service.name)}`}
        >
          <h3>{service.name}</h3>
          <p>{service.description}</p>
          <span className="card-link" style={{ marginTop: "auto", paddingTop: "8px" }}>
            Explore department <Icon type="arrow" size={16} />
          </span>
        </Link>
      ))}
    </div>
  );
}

export function WhyChoose() {
  const pillars = [
    {
      icon: "clock",
      title: "24/7 Emergency Care",
      text: "Round-the-clock emergency room response and urgent triage.",
    },
    {
      icon: "person",
      title: "Specialist Physicians",
      text: "Consultants across Pediatrics, Cardiology, Surgery, Gynae, ENT & Medicine.",
    },
    {
      icon: "shield",
      title: "Sehat Card Plus",
      text: "Dedicated facilitation counter to guide eligible patients.",
    },
    {
      icon: "heart",
      title: "OT & 24/7 Laboratory",
      text: "Modern operation theaters, digital X-ray, ECG, ICU, and NICU.",
    },
  ];

  return (
    <section className="section ice-band" aria-label="Why choose Shifa Medical Complex">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow">Why choose Shifa Medical Complex</p>
            <h2>Trusted Care in Puran, Shangla</h2>
          </div>
          <Link href="/facilities" className="view-all-link">
            View All <Icon type="arrow" size={16} />
          </Link>
        </div>

        <div className="why-grid">
          {pillars.map((item) => (
            <div className="why-item" key={item.title}>
              <span className="why-icon" aria-hidden="true">
                <Icon type={item.icon} size={20} />
              </span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Services() {
  const featured = SERVICES.slice(0, 4);

  return (
    <section id="services" className="section wrap">
      <div className="section-head">
        <div>
          <p className="eyebrow">Our specialties</p>
          <h2>Core Medical Specialties</h2>
          <p className="lede">
            Specialist outpatient consultations and 24/7 diagnostic care. Confirm current OPD availability with reception.
          </p>
        </div>
        <Link href="/departments" className="view-all-link">
          All 13 Departments <Icon type="arrow" size={16} />
        </Link>
      </div>

      <div className="grid-4">
        {featured.map((service) => {
          const media = SPECIALTY_MEDIA[service.name] || {
            src: "/images/hero.webp",
            icon: "plus",
          };
          return (
            <Link
              key={service.name}
              href={`/departments/${slug(service.name)}`}
              className="photo-card"
            >
              <div className="photo-card-media">
                <Image
                  src={media.src}
                  alt={`${service.name} at Shifa Medical Complex`}
                  width={500}
                  height={320}
                  sizes="(max-width: 560px) 100vw, (max-width: 1080px) 50vw, 25vw"
                />
              </div>
              <div className="photo-card-body">
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <span className="card-link" style={{ marginTop: "auto", paddingTop: "8px" }}>
                  Explore department <Icon type="arrow" size={15} />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
