import { HOSPITAL } from "./data/hospital";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: new URL("/sitemap.xml", HOSPITAL.siteUrl).href,
  };
}
