import { HOSPITAL, pages, DOCTORS, SERVICES, slug } from "./data/hospital";

export default function sitemap() {
  return [
    ...pages.map(([p]) => p),
    ...DOCTORS.map((d) => `/doctors/${slug(d.name)}`),
    ...SERVICES.map((s) => `/departments/${slug(s.name)}`),
  ].map((p) => ({
    url: new URL(p, HOSPITAL.siteUrl).href,
  }));
}
