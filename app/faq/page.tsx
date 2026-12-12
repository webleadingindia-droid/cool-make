import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import FAQAccordion from "@/components/FAQAccordion";
import JsonLd from "@/components/JsonLd";
import CTA from "@/components/CTA";
import { faqs } from "@/data/faqs";

export const metadata: Metadata = {
  title: "FAQs | Refrigeration, Cold Storage & HVAC Questions – COLD MAKE",
  description: "Answers to common questions about COLD MAKE cold storage, industrial and commercial refrigeration, HVAC, maintenance, quotations and contact.",
  alternates: { canonical: "/faq" },
};
export default function FaqPage() {
  return (
    <PageShell>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <PageHero eyebrow="FAQ" title="Frequently Asked Questions" crumbs={[{ label: "FAQ" }]} />
      <section className="bg-surface py-16 lg:py-24"><div className="container-x max-w-3xl"><FAQAccordion items={faqs} /></div></section>
      <CTA />
    </PageShell>
  );
}
