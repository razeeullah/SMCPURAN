import { notFound } from "next/navigation";
import {
  DOCTORS,
  HOSPITAL,
  appointmentFor,
  getInitials,
  slug,
} from "../../data/hospital";
import { Action, Icon, JsonLd, PageIntro, pageMeta } from "../../components/UI";

export const dynamicParams = false;

export function generateStaticParams() {
  return DOCTORS.map((d) => ({ slug: slug(d.name) }));
}

export async function generateMetadata({ params }) {
  const p = await params;
  const d = DOCTORS.find((x) => slug(x.name) === p.slug);
  return d
    ? pageMeta(
        d.name,
        `${d.specialty} consultant listed at Shifa Medical Complex, Puran, Shangla. Confirm OPD availability with reception.`,
        `/doctors/${p.slug}`
      )
    : {};
}

export default async function DoctorProfilePage({ params }) {
  const p = await params;
  const d = DOCTORS.find((x) => slug(x.name) === p.slug);
  if (!d) notFound();

  return (
    <>
      <PageIntro
        title={d.name}
        eyebrow={d.specialty}
        description="Consultant profile · Shifa Medical Complex, Puran, Shangla"
        trail={[{ name: "Doctors", href: "/doctors" }]}
      />

      <section className="wrap section profile-grid">
        <article className="profile-card">
          <div className="doctor-top">
            <span
              className="doctor-avatar"
              style={{ width: "68px", height: "68px", fontSize: "1.25rem" }}
              aria-hidden="true"
            >
              {getInitials(d.name)}
            </span>
            <div>
              <span className="doctor-specialty">{d.specialty}</span>
              <h2 style={{ marginTop: "4px" }}>{d.name}</h2>
            </div>
          </div>
          <h2>Qualifications</h2>
          <p>{d.qualifications}</p>
          <h2>Department</h2>
          <p>{d.specialty}</p>
          <Action href={`/departments/${slug(d.specialty)}`} secondary>
            Explore {d.specialty}
          </Action>
        </article>

        <article className="booking-form">
          <p className="eyebrow">Appointment information</p>
          <h2>OPD &amp; availability</h2>
          <p className="doctor-timing" style={{ borderTop: 0, paddingTop: 0 }}>
            <Icon type="clock" size={18} />
            <span>{d.timing}</span>
          </p>
          <p>
            Listed OPD schedules are subject to change. Please confirm your appointment and current availability directly with hospital reception.
          </p>
          <Action href={appointmentFor(d.name)}>Book via WhatsApp</Action>
          <Action
            href={`/appointments?doctor=${encodeURIComponent(d.name)}`}
            secondary
          >
            Request preferred time
          </Action>
        </article>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Physician",
          name: d.name,
          url: `${HOSPITAL.siteUrl}/doctors/${p.slug}`,
          description: `${d.specialty} — ${d.qualifications}`,
          medicalSpecialty: d.specialty,
          worksFor: { "@id": `${HOSPITAL.siteUrl}/#hospital` },
        }}
      />
    </>
  );
}

