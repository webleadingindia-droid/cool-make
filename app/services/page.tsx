import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import ServiceCard from "@/components/ServiceCard";
import SectionHeading from "@/components/SectionHeading";
import CTA from "@/components/CTA";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import { services, processSteps } from "@/data/services";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Refrigeration, Cold Storage & HVAC Services | COLD MAKE",
  description: "Explore COLD MAKE services: cold storage, cold room installation, commercial refrigeration, industrial cooling, HVAC, AC installation and repair, chillers and AMC.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <PageShell>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title, url: `${SITE.url}/services/${s.slug}` })) }} />
      <PageHero eyebrow="Our Services" title="Comprehensive Cooling & Refrigeration Services" text="Cold storage, refrigeration, HVAC, air conditioning and maintenance solutions for businesses and industries." crumbs={[{ label: "Services" }]} />
      <section className="bg-surface py-16 lg:py-24">
        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center text-muted"><p>COLD MAKE offers twelve core services covering the full life of a cooling system: planning, installation, commissioning and maintenance. Choose a service below for detailed information, typical applications and what we consider when planning your project.</p></div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (<Reveal key={s.slug} delay={(i % 3) * 80}><ServiceCard s={s} /></Reveal>))}
          </div>
        </div>
      </section>
      <section className="bg-white py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Process" title="How Every Project Works" />
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((s, i) => (<li key={s.t} className="rounded-2xl border border-slate-200 bg-surface p-6"><span className="grid h-10 w-10 place-items-center rounded-full bg-brand font-bold text-white">{i + 1}</span><h3 className="mt-4 font-bold">{s.t}</h3><p className="mt-2 text-sm text-muted">{s.d}</p></li>))}
          </ol>
        </div>
      </section>
      <CTA />
    </PageShell>
  );
}
