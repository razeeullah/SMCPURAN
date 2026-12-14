import { CONTACT } from "../data/hospital";

const STEPS = [
  [
    "Before your visit",
    "Bring your CNIC, Sehat Card if applicable, previous reports and prescriptions, and a list of current medicines. Confirm your appointment with reception first.",
  ],
  [
    "On arrival",
    "Visit reception at the hospital. Ask about appointment timing, consultation fees, and any Sehat Card Plus documentation.",
  ],
  [
    "During your visit",
    "Discuss your medicines and allergies privately with your doctor. Ask about next steps, tests, and follow-up.",
  ],
  [
    "After your visit",
    "Collect your reports and prescriptions. Arrange any follow-up advised by your doctor before leaving.",
  ],
];

export default function PatientGuide() {
  return (
    <div style={{ display: "grid", gap: "28px" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px",
        }}
      >
        {STEPS.map(([title, text], index) => (
          <article key={title} className="service-card">
            <span className="eyebrow" style={{ marginBottom: 0 }}>
              Step {String(index + 1).padStart(2, "0")}
            </span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <p className="notice">
        Contact <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a> to confirm visiting hours, fees, and attendant policies.
      </p>
    </div>
  );
}
