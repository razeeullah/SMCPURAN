export const CONTACT = {
  phoneDisplay: "0346 8877806",
  phoneHref: "tel:+923468877806",
  whatsapp: "https://wa.me/923468877806",
  whatsappNumber: "923468877806",
  email: "smcpuran2023@gmail.com",
  facebook: "https://www.facebook.com/profile.php?id=100070098468852",
  address: "Main Mingora Road, Bangalai, Aloch Puran, Shangla, Khyber Pakhtunkhwa",
};

export const TIME_SLOTS = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
];

export const SERVICES = [
  {
    name: "Cardiology",
    description: "Heart health and interventional cardiology consultations.",
  },
  {
    name: "Pediatrics",
    description: "Specialist consultations for infants and children.",
  },
  {
    name: "Gynecology & obstetrics",
    description: "Women\u2019s health, pregnancy care and fertility consultations.",
  },
  {
    name: "General & laparoscopic surgery",
    description: "General, laparoscopic and bariatric surgery consultations.",
  },
  {
    name: "Gastroenterology",
    description: "Digestive and gastrointestinal specialist consultations.",
  },
  {
    name: "ENT",
    description: "Ear, nose and throat specialist consultations.",
  },
  {
    name: "Internal medicine",
    description: "General medical consultations, including diabetes and blood pressure.",
  },
  {
    name: "Neurology",
    description: "Visiting neurology and stroke specialist services advertised previously; confirm availability.",
  },
  {
    name: "Diagnostics",
    description: "Laboratory testing and X-ray services.",
  },
  {
    name: "Laboratory",
    description: "24/7 laboratory testing services.",
  },
  {
    name: "ECG",
    description: "ECG heart monitoring services.",
  },
  {
    name: "X-ray",
    description: "X-ray imaging services.",
  },
  {
    name: "Operation theater",
    description: "Modern operation theatres for surgical care.",
  },
];

export const DOCTORS = [
  {
    name: "Dr. Muhammad Waqas",
    specialty: "Pediatrics",
    qualifications: "MBBS, MCPS, FCPS (Paeds), MRCPCH (UK), CHR (AKU)",
    timing: "Daily \u00b7 9 AM\u20135 PM",
  },
  {
    name: "Dr. Taskeen Naz",
    specialty: "Pediatrics",
    qualifications: "MBBS, MCPS, FCPS (Paeds), MRCPCH (UK)",
    timing: "Daily \u00b7 9 AM\u20135 PM",
  },
  {
    name: "Dr. Irfan Ullah",
    specialty: "Pediatrics",
    qualifications: "Children\u2019s specialist",
    timing: "Confirm current OPD with reception",
  },
  {
    name: "Dr. Shafaq Bakhtawar",
    specialty: "Gynecology & obstetrics",
    qualifications: "MBBS, MCPS (Gynae), FCPS (Gynae)",
    timing: "Daily \u00b7 9 AM\u20134 PM",
  },
  {
    name: "Dr. Maria Siddiqi",
    specialty: "General & laparoscopic surgery",
    qualifications: "FCPS (General Surgery), MRCS (UK) \u2014 spelling/credentials to confirm",
    timing: "Contact reception",
  },
  {
    name: "Dr. Zubair Ahmad",
    specialty: "General & laparoscopic surgery",
    qualifications: "MBBS (KMC), FCPS (General Surgery)",
    timing: "Contact reception",
  },
  {
    name: "Dr. Abdul Sattar",
    specialty: "ENT",
    qualifications: "FCPS (ENT)",
    timing: "Friday \u00b7 10 AM\u20135 PM",
  },
  {
    name: "Dr. Irshad Ahmad",
    specialty: "Cardiology",
    qualifications: "FCPS (Cardiology)",
    timing: "Wednesday \u00b7 9 AM\u20134 PM",
  },
  {
    name: "Dr. Suleman Khan",
    specialty: "Gastroenterology",
    qualifications: "MBBS, FCPS (Gastro), MRCP (UK)",
    timing: "Sunday \u00b7 9 AM\u20135 PM",
  },
  {
    name: "Dr. Junaid Khan",
    specialty: "Internal medicine",
    qualifications: "MBBS, FCPS (General Medicine)",
    timing: "Contact reception",
  },
];

export const FACILITIES = [
  { key: "pharmacy", name: "Pharmacy", description: "On-site pharmacy for prescribed medicines and essentials." },
  { key: "nicu", name: "NICU", description: "Neonatal Intensive Care Unit for newborn and infant care." },
  { key: "icu", name: "ICU", description: "Intensive Care Unit with continuous patient monitoring." },
  { key: "ot", name: "Operation Theater", description: "Modern operation theaters equipped for surgical procedures." },
  { key: "xray", name: "X-Ray", description: "Digital X-ray diagnostic imaging services." },
  { key: "emergency", name: "Emergency Situation Handling", description: "24/7 emergency care, trauma response, and urgent situation handling." },
  { key: "lab", name: "Laboratory", description: "24/7 diagnostic laboratory testing services." },
  { key: "sehat-card", name: "Sehat Card", description: "Dedicated Sehat Card Plus facilitation counter." },
  { key: "private-room", name: "Private Room", description: "Comfortable private inpatient rooms for patients and families." },
  { key: "ac-heater", name: "AC & Heater Service", description: "Climate-controlled rooms with air conditioning and heating." },
  { key: "power-backup", name: "Power Backup", description: "Uninterrupted power backup for continuous hospital care." },
  { key: "professional-staff", name: "Professional Staff", description: "Trained doctors, nurses, and support staff dedicated to patient care." },
];

export const GALLERY = [
  { src: "/images/reception.webp", caption: "Main reception & registration desk" },
  { src: "/images/gallery-reception.webp", caption: "Emergency room entrance" },
  { src: "/images/gallery-emergency.webp", caption: "Sehat Card Plus facilitation counter" },
  { src: "/images/operation-theater.webp", caption: "Operation theater" },
];

export const EXTENDED_GALLERY = [
  ...GALLERY,
  { src: "/images/gallery-inpatient.webp", caption: "SMC Pharmacy" },
  { src: "/images/gallery-ward.webp", caption: "Surgical suite" },
];

export const HOSPITAL = {
  name: "Shifa Medical Complex",
  shortName: "SMC Puran",
  location: "Puran, Shangla",
  established: 2023,
  logo: "/images/logo.jpg",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://smcpuran1.vercel.app",
  emergency: "24/7 emergency care",
};

export const slug = (name) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const getInitials = (name) =>
  name
    .replace(/Prof\. |Dr\. /g, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("");

export const DOCTOR_SPECIALTIES = [...new Set(DOCTORS.map((d) => d.specialty))];

export const appointmentMessage =
  "Assalam-o-Alaikum, I would like to inquire about booking an appointment at SMC PURAN Hospital. Please guide me regarding doctor availability and appointment timings.";

export const whatsappLink = (message = appointmentMessage) =>
  `${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;

export const appointmentFor = (name) =>
  whatsappLink(`${appointmentMessage}\nPreferred doctor or service: ${name}`);

export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${HOSPITAL.name}, ${CONTACT.address}, Pakistan`
)}`;

export const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
  `${HOSPITAL.name}, ${CONTACT.address}, Pakistan`
)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

export const pages = [
  ["/", "Home"],
  ["/about", "About"],
  ["/departments", "Departments"],
  ["/doctors", "Doctors"],
  ["/facilities", "Facilities"],
  ["/patient-guide", "Patient guide"],
  ["/appointments", "Appointments"],
  ["/resources", "Resources"],
  ["/contact", "Contact"],
  ["/privacy", "Privacy"],
  ["/scroll-world", "3D Video Tour"],
];
