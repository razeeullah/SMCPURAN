import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import { HOSPITAL, CONTACT } from "./data/hospital";
import { JsonLd } from "./components/UI";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(HOSPITAL.siteUrl),
  title: {
    default: "Shifa Medical Complex | Hospital in Puran, Shangla",
    template: "%s | Shifa Medical Complex",
  },
  description:
    "Find doctors, specialist consultations, 24/7 emergency care, diagnostic services and appointment information at Shifa Medical Complex in Puran, Shangla.",
  openGraph: {
    type: "website",
    siteName: HOSPITAL.name,
    images: ["/images/hero.webp"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/hero.webp"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": ["Hospital", "MedicalOrganization"],
            "@id": `${HOSPITAL.siteUrl}/#hospital`,
            name: HOSPITAL.name,
            alternateName: "SMC Puran",
            url: HOSPITAL.siteUrl,
            logo: `${HOSPITAL.siteUrl}${HOSPITAL.logo}`,
            image: `${HOSPITAL.siteUrl}/images/hero.webp`,
            telephone: "+923468877806",
            email: CONTACT.email,
            address: {
              "@type": "PostalAddress",
              streetAddress: "Main Mingora Road, Bangalai, Aloch Puran",
              addressLocality: "Shangla",
              addressRegion: "Khyber Pakhtunkhwa",
              addressCountry: "PK",
            },
            sameAs: [CONTACT.facebook],
          }}
        />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
