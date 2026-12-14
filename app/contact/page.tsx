import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import ContactSection from "@/components/ContactSection";
import { getSettings, getServices } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { page_contact: p } = await getSettings();
  return { title: p.metaTitle, description: p.metaDescription, alternates: { canonical: "/contact" } };
}

export default async function ContactPage() {
  const [{ page_contact: p, general }, services] = await Promise.all([getSettings(), getServices()]);
  return (
    <PageShell>
      <PageHero eyebrow={p.eyebrow} title={p.title} text={p.text} crumbs={[{ label: "Contact" }]} />
      <ContactSection general={general} content={p} services={services.map((s) => ({ slug: s.slug, title: s.title }))} />
    </PageShell>
  );
}
