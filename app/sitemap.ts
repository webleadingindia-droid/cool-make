import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { services } from "@/data/services";
import { industries } from "@/data/industries";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/services", "/industries", "/projects", "/gallery", "/faq", "/contact", "/privacy-policy", "/terms-and-conditions"];
  const paths = [...pages, ...services.map((s) => `/services/${s.slug}`), ...industries.map((i) => `/industries/${i.slug}`)];
  return paths.map((p) => ({ url: `${SITE.url}${p}`, lastModified: new Date(), priority: p === "" ? 1 : p.split("/").length > 2 ? 0.7 : 0.8 }));
}
