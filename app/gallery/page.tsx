import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import GalleryGrid from "@/components/GalleryGrid";
import CTA from "@/components/CTA";
import { getSettings, getGallery } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { page_gallery: p } = await getSettings();
  return { title: p.metaTitle, description: p.metaDescription, alternates: { canonical: "/gallery" } };
}

export default async function GalleryPage() {
  const [{ page_gallery: p }, images] = await Promise.all([getSettings(), getGallery()]);
  return (
    <PageShell>
      <PageHero eyebrow={p.eyebrow} title={p.title} text={p.text} crumbs={[{ label: "Gallery" }]} />
      <section className="bg-navy py-16 lg:py-24"><div className="container-x"><GalleryGrid galleryImages={images} /></div></section>
      <CTA />
    </PageShell>
  );
}
