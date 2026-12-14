import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import FAQAccordion from "@/components/FAQAccordion";
import JsonLd from "@/components/JsonLd";
import CTA from "@/components/CTA";
import { getSettings, getFaqs } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { page_faq: p } = await getSettings();
  return { title: p.metaTitle, description: p.metaDescription, alternates: { canonical: "/faq" } };
}

export default async function FaqPage() {
  const [{ page_faq: p }, faqs] = await Promise.all([getSettings(), getFaqs()]);
  return (
    <PageShell>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <PageHero eyebrow={p.eyebrow} title={p.title} text={p.text || undefined} crumbs={[{ label: "FAQ" }]} />
      <section className="bg-surface py-16 lg:py-24"><div className="container-x max-w-3xl"><FAQAccordion items={faqs} /></div></section>
      <CTA />
    </PageShell>
  );
}
