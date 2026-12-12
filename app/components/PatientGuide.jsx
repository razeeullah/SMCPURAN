const STEPS = [
  { n: "STEP 1", title: "Before your visit", text: "Bring your CNIC, Sehat Card if you have one, previous reports and prescriptions, and a list of medicines you take. Book first, staff must confirm." },
  { n: "STEP 2", title: "On arrival", text: "Come to reception at Main Mingora Road, Bangalai, Aloch Puran, Shangla. Confirm your appointment. Ask at the Sehat Card Plus counter about eligibility." },
  { n: "STEP 3", title: "During your visit", text: "Tell the doctor about medicines and allergies. Ask in simple words what the treatment is, how long it will take, and when to come back." },
  { n: "STEP 4", title: "After your visit", text: "Collect reports and medicine from the hospital pharmacy, and book a follow-up if advised. For urgent help, call 0346 8877806." },
];

export default function PatientGuide() {
  return (
    <section id="patient-guide" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[.22em] text-teal-700">For patients</p>
      <h2 className="font-display mb-10 text-4xl text-navy sm:text-5xl">Patient guide.</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s) => (
          <div key={s.n} className="border border-slate-200 p-6">
            <p className="mb-2 text-xs font-bold text-teal-700">{s.n}</p>
            <h3 className="font-display mb-2 text-xl text-navy">{s.title}</h3>
            <p className="text-sm leading-relaxed text-slate-500">{s.text}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 border border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">
        Please ask reception about visiting hours, how many attendants can stay, and test / treatment prices. These were not provided, so they are not listed here.
      </p>
    </section>
  );
}
