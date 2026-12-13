export const CONTACT = {
  phoneDisplay: "0346 8877806",
  phoneHref: "tel:+923468877806",
  whatsapp: "https://wa.me/923468877806",
  whatsappNumber: "923468877806",
  email: "smcpuran2023@gmail.com",
  facebook: "https://www.facebook.com/profile.php?id=100070098468852",
  address: "Main Mingora Road, Bangalai, Aloch Puran, Shangla, Khyber Pakhtunkhwa",
};

export const TIME_SLOTS = ["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"];

export const SERVICES = [
  { name: "Cardiology", description: "Heart health and interventional cardiology consultations." },
  { name: "Pediatrics", description: "Specialist consultations for infants and children." },
  { name: "Gynecology & obstetrics", description: "Women\u2019s health, pregnancy care and fertility consultations." },
  { name: "General & laparoscopic surgery", description: "General, laparoscopic and bariatric surgery consultations." },
  { name: "Gastroenterology", description: "Digestive and gastrointestinal specialist consultations." },
  { name: "ENT", description: "Ear, nose and throat specialist consultations." },
  { name: "Internal medicine", description: "General medical consultations, including diabetes and blood pressure." },
  { name: "Neurology", description: "Visiting neurology and stroke specialist services advertised previously; confirm availability." },
  { name: "Diagnostics", description: "Laboratory testing and X-ray services." },
  { name: "Laboratory", description: "24/7 laboratory testing services." },
  { name: "ECG", description: "ECG heart monitoring services." },
  { name: "X-ray", description: "X-ray imaging services." },
  { name: "Operation theater", description: "Modern operation theatres for surgical care." },
];

export const DOCTORS = [
  { name: "Dr. Muhammad Waqas", specialty: "Pediatrics", qualifications: "MBBS, MCPS, FCPS (Paeds), MRCPCH (UK), CHR (AKU)", timing: "Daily \u00b7 9 AM\u20135 PM" },
  { name: "Dr. Taskeen Naz", specialty: "Pediatrics", qualifications: "MBBS, MCPS, FCPS (Paeds), MRCPCH (UK)", timing: "Daily \u00b7 9 AM\u20135 PM" },
  { name: "Dr. Irfan Ullah", specialty: "Pediatrics", qualifications: "Children\u2019s specialist", timing: "Confirm current OPD with reception" },
  { name: "Dr. Shafaq Bakhtawar", specialty: "Gynecology & obstetrics", qualifications: "MBBS, MCPS (Gynae), FCPS (Gynae)", timing: "Daily \u00b7 9 AM\u20134 PM" },
  { name: "Dr. Maria Siddiqi", specialty: "General & laparoscopic surgery", qualifications: "FCPS (General Surgery), MRCS (UK) \u2014 spelling/credentials to confirm", timing: "Contact reception" },
  { name: "Dr. Zubair Ahmad", specialty: "General & laparoscopic surgery", qualifications: "MBBS (KMC), FCPS (General Surgery)", timing: "Contact reception" },
  { name: "Dr. Abdul Sattar", specialty: "ENT", qualifications: "FCPS (ENT)", timing: "Friday \u00b7 10 AM\u20135 PM" },
  { name: "Dr. Irshad Ahmad", specialty: "Cardiology", qualifications: "FCPS (Cardiology)", timing: "Wednesday \u00b7 9 AM\u20134 PM" },
  { name: "Dr. Suleman Khan", specialty: "Gastroenterology", qualifications: "MBBS, FCPS (Gastro), MRCP (UK)", timing: "Sunday \u00b7 9 AM\u20135 PM" },
  { name: "Dr. Junaid Khan", specialty: "Internal medicine", qualifications: "MBBS, FCPS (General Medicine)", timing: "Contact reception" },
];

/* Photo filenames do NOT match their contents (verified visually 2026-12-14):
   gallery-entrance = operation theatre, gallery-reception = emergency room,
   gallery-emergency = Sehat Card Plus counter, gallery-ward = operation
   theatre (2nd angle), gallery-inpatient = SMC Pharmacy.
   Captions below describe what each photo actually shows — trust the
   caption, not the filename. */
export const GALLERY = [
  { src: "/images/hero.webp", caption: "Hospital entrance" },
  { src: "/images/reception.webp", caption: "Reception" },
  { src: "/images/gallery-reception.webp", caption: "Emergency room" },
  { src: "/images/gallery-emergency.webp", caption: "Sehat Card Plus counter" },
];
