import type { Settings } from "./types";

export const phoneHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export const whatsappLink = (g: Settings["general"], text?: string) =>
  `https://wa.me/${g.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(text ?? g.whatsappMessage)}`;

export const siteUrl = (g: Settings["general"]) => g.url.replace(/\/+$/, "");

export const slugify = (s: string) =>
  s.toLowerCase().trim().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

/** image path -> usable src. Accepts "/images/x.jpg", "https://..." or "" */
export const imgSrc = (s: string, fallback = "/images/hero.jpg") => (s && s.trim() ? s.trim() : fallback);
