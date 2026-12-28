import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import ServiceCard from "@/components/ServiceCard";
import SectionHeading from "@/components/SectionHeading";
import CTA from "@/components/CTA";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import { getSettings, getServices } from "@/lib/content";
import { siteUrl } from "@/lib/site";
import { servicesAddon } from "@/data/services-addon";

export async function generateMetadata(): Promise<Metadata> {
  const { page_services: p } = await getSettings();
  return { title: p.metaTitle, description: p.metaDescription, alternates: { canonical: "/services" } };
}

export default async function ServicesPage() {
  const [{ page_services: p, process, general }, services] = await Promise.all([getSettings(), getServices()]);
  const base = siteUrl(general);
  const addonSlugs = new Set(servicesAddon.map((s) => s.slug));
  const core = services.filter((s) => !addonSlugs.has(s.slug));
  const addons = services.filter((s) => addonSlugs.has(s.slug));
  return (
    <PageShell>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title, url: `${base}/services/${s.slug}` })) }} />
      <PageHero eyebrow={p.eyebrow} title={p.title} text={p.text} crumbs={[{ label: "Services" }]} />
      <section className="bg-surface py-16 lg:py-24">
        <div className="container-x">
          {p.intro && <div className="mx-auto max-w-3xl text-center text-muted"><p>{p.intro}</p></div>}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {core.map((s, i) => (<Reveal key={s.slug} delay={(i % 3) * 80}><ServiceCard s={s} /></Reveal>))}
          </div>
          {addons.length > 0 && (<>
            <h2 className="mt-20 text-center text-3xl font-extrabold">Add On Services</h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {addons.map((s, i) => (<Reveal key={s.slug} delay={(i % 3) * 80}><ServiceCard s={s} /></Reveal>))}
            </div>
          </>)}
        </div>
      </section>
      <section className="bg-white py-20">
        <div className="container-x">
          <SectionHeading eyebrow={p.processEyebrow} title={p.processTitle} />
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {process.steps.map((s, i) => (<li key={i} className="rounded-2xl border border-slate-200 bg-surface p-6"><span className="grid h-10 w-10 place-items-center rounded-full bg-brand font-bold text-white">{i + 1}</span><h3 className="mt-4 font-bold">{s.t}</h3><p className="mt-2 text-sm text-muted">{s.d}</p></li>))}
          </ol>
        </div>
      </section>
      <CTA />
    </PageShell>
  );
}
