import { notFound } from "next/navigation";
import { SERVICES, DOCTORS, slug, appointmentFor } from "../../data/hospital";
import { PageIntro, pageMeta, Action, SectionHead } from "../../components/UI";
import { DoctorCard } from "../../components/Doctors";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: slug(s.name) }));
}

export async function generateMetadata({ params }) {
  const p = await params;
  const s = SERVICES.find((x) => slug(x.name) === p.slug);
  return s ? pageMeta(s.name, s.description, `/departments/${p.slug}`) : {};
}

export default async function DepartmentPage({ params }) {
  const p = await params;
  const s = SERVICES.find((x) => slug(x.name) === p.slug);
  if (!s) notFound();

  const doctors = DOCTORS.filter((d) => d.specialty === s.name);

  return (
    <>
      <PageIntro
        title={s.name}
        eyebrow="Medical services"
        description={s.description}
        trail={[{ name: "Departments", href: "/departments" }]}
      />

      <section className="wrap section">
        <div className="cta-banner">
          <div>
            <p className="eyebrow">Consultation inquiry</p>
            <h2>Plan your consultation</h2>
            <p>
              Ask reception about current availability, appointment timings, and any preparation needed.
            </p>
          </div>
          <div className="cta-actions">
            <Action href={appointmentFor(s.name)}>Ask via WhatsApp</Action>
          </div>
        </div>

        {doctors.length > 0 && (
          <div className="section" style={{ paddingBottom: 0 }}>
            <SectionHead eyebrow="Consultants" title="Find a specialist" />
            <div className="grid-3">
              {doctors.map((d) => (
                <DoctorCard key={d.name} doctor={d} />
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );
}

