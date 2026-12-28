import { cache } from "react";
import { publicClient } from "./supabase-public";
import { hasSupabase } from "./supabase-env";
import { DEFAULT_SETTINGS } from "./defaults";
import type { Settings, SettingsKey, Service, Industry, GalleryImage, Faq, Testimonial } from "./types";
import { services as staticServices } from "@/data/services";
import { industries as staticIndustries } from "@/data/industries";
import { industrySeo } from "@/data/industry-seo";
import { galleryImages as staticGallery } from "@/data/projects";
import { faqs as staticFaqs } from "@/data/faqs";

/* ------------------------------------------------------------------ */
/* Fallbacks (website Supabase ke bina bhi chalti rahe)                */
/* ------------------------------------------------------------------ */
const fallbackServices: Service[] = staticServices.map((s) => ({ ...s }));
const fallbackIndustries: Industry[] = staticIndustries.map((i) => {
  const seo = industrySeo[i.slug];
  return {
    slug: i.slug, name: i.name, title: i.title, short: i.short, icon: i.icon,
    intro: i.intro, needs: i.needs, solutions: i.solutions,
    metaTitle: seo?.metaTitle ?? `${i.title} | COLD MAKE`,
    metaDescription: seo?.metaDescription ?? i.intro[0] ?? "",
    temperature: seo?.temperature ?? "",
    planning: seo?.planning ?? "",
    faqs: seo?.faqs ?? [],
  };
});
const seen = new Set<string>();
const fallbackGallery: GalleryImage[] = staticGallery.filter((g) => (seen.has(g.src) ? false : (seen.add(g.src), true)));
const fallbackFaqs: Faq[] = staticFaqs.map((f) => ({ ...f }));
// Draft reviews: replace with real client feedback, then set sample to false.
const fallbackTestimonials: Testimonial[] = [
  { name: "Rajesh Sharma", role: "Dairy business owner", text: "COLD MAKE planned our cold room around our daily milk load. Installation was neat, the temperature stays steady and the team explained everything clearly.", photo: "", sample: true },
  { name: "Priya Mehta", role: "Frozen food business", text: "From site visit to handover, the process was smooth. Our freezer room performs well and service support is quick whenever we call.", photo: "", sample: true },
  { name: "Imran Khan", role: "Fruit trader", text: "The ripening chamber gives us uniform colour batch after batch. Good workmanship, honest advice and timely delivery.", photo: "", sample: true },
];

/* ------------------------------------------------------------------ */
/* Helpers                                                              */
/* ------------------------------------------------------------------ */
const arr = <T,>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);
const str = (v: unknown, d = "") => (typeof v === "string" ? v : d);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = Record<string, any>;

async function fetchRows(table: string): Promise<Row[] | null> {
  if (!hasSupabase) return null;
  try {
    const { data, error } = await publicClient()
      .from(table)
      .select("*")
      .eq("is_published", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });
    if (error) throw error;
    return (data ?? []) as Row[];
  } catch (e) {
    console.error(`[content] ${table} fetch failed, using fallback:`, e instanceof Error ? e.message : e);
    return null;
  }
}

/* ------------------------------------------------------------------ */
/* Settings                                                             */
/* ------------------------------------------------------------------ */
export const getSettings = cache(async (): Promise<Settings> => {
  const out = structuredClone(DEFAULT_SETTINGS) as Settings;
  if (!hasSupabase) return out;
  try {
    const { data, error } = await publicClient().from("site_settings").select("key,value");
    if (error) throw error;
    for (const row of data ?? []) {
      const key = row.key as SettingsKey;
      if (key in out && row.value && typeof row.value === "object" && !Array.isArray(row.value)) {
        (out as Record<string, unknown>)[key] = { ...(out[key] as object), ...(row.value as object) };
      }
    }
  } catch (e) {
    console.error("[content] settings fetch failed, using defaults:", e instanceof Error ? e.message : e);
  }
  return out;
});

/* ------------------------------------------------------------------ */
/* Services                                                             */
/* ------------------------------------------------------------------ */
const mapService = (r: Row): Service => ({
  slug: str(r.slug), title: str(r.title), short: str(r.short), icon: str(r.icon, "Snowflake"), image: str(r.image),
  metaTitle: str(r.meta_title) || `${str(r.title)} | COLD MAKE`,
  metaDescription: str(r.meta_description) || str(r.short),
  intro: arr<string>(r.intro), offerings: arr<string>(r.offerings), applications: arr<string>(r.applications),
  planning: arr<string>(r.planning), benefits: arr<{ t: string; d: string }>(r.benefits), faqs: arr<Faq>(r.faqs),
});

export const getServices = cache(async (): Promise<Service[]> => {
  const rows = await fetchRows("services");
  return rows ? rows.map(mapService) : fallbackServices;
});
export async function getService(slug: string) {
  return (await getServices()).find((s) => s.slug === slug);
}

/* ------------------------------------------------------------------ */
/* Industries                                                           */
/* ------------------------------------------------------------------ */
const mapIndustry = (r: Row): Industry => ({
  slug: str(r.slug), name: str(r.name), title: str(r.title) || str(r.name), short: str(r.short), icon: str(r.icon, "Factory"),
  intro: arr<string>(r.intro), needs: arr<string>(r.needs), solutions: arr<string>(r.solutions),
  metaTitle: str(r.meta_title) || `${str(r.title) || str(r.name)} | COLD MAKE`,
  metaDescription: str(r.meta_description) || str(r.short),
  temperature: str(r.temperature), planning: str(r.planning), faqs: arr<Faq>(r.faqs),
});

export const getIndustries = cache(async (): Promise<Industry[]> => {
  const rows = await fetchRows("industries");
  return rows ? rows.map(mapIndustry) : fallbackIndustries;
});
export async function getIndustry(slug: string) {
  return (await getIndustries()).find((i) => i.slug === slug);
}

/* ------------------------------------------------------------------ */
/* Projects, gallery, FAQs, testimonials                                */
/* ------------------------------------------------------------------ */
export const getGallery = cache(async (): Promise<GalleryImage[]> => {
  const rows = await fetchRows("gallery_images");
  return rows ? rows.map((r) => ({ id: str(r.id), src: str(r.src), alt: str(r.alt), h: str(r.aspect, "aspect-[4/3]") })) : fallbackGallery;
});

export const getFaqs = cache(async (): Promise<Faq[]> => {
  const rows = await fetchRows("faqs");
  return rows ? rows.map((r) => ({ q: str(r.q), a: str(r.a) })) : fallbackFaqs;
});

export const getTestimonials = cache(async (): Promise<Testimonial[]> => {
  const rows = await fetchRows("testimonials");
  return rows
    ? rows.map((r) => ({ id: str(r.id), name: str(r.name), role: str(r.role), text: str(r.text), photo: str(r.photo), sample: Boolean(r.is_sample) }))
    : fallbackTestimonials;
});
