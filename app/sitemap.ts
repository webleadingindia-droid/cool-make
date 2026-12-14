import type { MetadataRoute } from "next";
import { getSettings, getServices, getIndustries } from "@/lib/content";
import { siteUrl } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ general }, services, industries] = await Promise.all([getSettings(), getServices(), getIndustries()]);
  const base = siteUrl(general);
  const pages = ["", "/about", "/services", "/industries", "/projects", "/gallery", "/faq", "/contact", "/privacy-policy", "/terms-and-conditions"];
  const paths = [...pages, ...services.map((s) => `/services/${s.slug}`), ...industries.map((i) => `/industries/${i.slug}`)];
  return paths.map((p) => ({ url: `${base}${p}`, lastModified: new Date(), priority: p === "" ? 1 : p.split("/").length > 2 ? 0.7 : 0.8 }));
}
