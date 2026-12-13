import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import { BackToTop, ScrollProgress } from "./components/motion";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata = {
  title: "Shifa Medical Complex Puran, Shangla | Your health is our priority",
  description:
    "Shifa Medical Complex Puran, Shangla. Specialist consultations, diagnostics, inpatient care and 24/7 emergency. Established 2023.",
  openGraph: {
    title: "Shifa Medical Complex Puran, Shangla",
    description:
      "Specialist consultations, diagnostics, inpatient care and 24/7 emergency in Puran, Shangla.",
    type: "website",
    locale: "en_PK",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="min-h-full bg-white text-slate-700 antialiased">
        <ScrollProgress />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <BackToTop />
      </body>
    </html>
  );
}
