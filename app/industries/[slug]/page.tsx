import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import ServiceCard from "@/components/ServiceCard";
import SectionHeading from "@/components/SectionHeading";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import FAQAccordion from "@/components/FAQAccordion";
import { getSettings, getIndustries, getIndustry, getServices } from "@/lib/content";
import { siteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = true;
export async function generateStaticParams() { return (await getIndustries()).map((i) => ({ slug: i.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const i = await getIndustry((await params).slug);
  if (!i) return {};
  const title = i.metaTitle;
  const description = i.metaDescription;
  return { title, description, alternates: { canonical: `/industries/${i.slug}` }, openGraph: { title, description, url: `/industries/${i.slug}` }, twitter: { card: "summary_large_image", title, description } };
}

export default async function IndustryPage({ params }: Props) {
  const ind = await getIndustry((await params).slug);
  if (!ind) notFound();
  const [{ general }, services] = await Promise.all([getSettings(), getServices()]);
  const base = siteUrl(general);
  const rel = ind.solutions.map((s) => services.find((x) => x.slug === s)).filter((x): x is NonNullable<typeof x> => !!x);
  return (
    <PageShell>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: ind.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ name: "Home", u: base }, { name: "Industries", u: `${base}/industries` }, { name: ind.name, u: `${base}/industries/${ind.slug}` }].map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.u })) }} />
      <PageHero eyebrow="Industry" title={ind.title} text={ind.short} crumbs={[{ label: "Industries", href: "/industries" }, { label: ind.name }]}>
        <Link href="/contact" className="btn-primary mt-8">Discuss Your Requirement</Link>
      </PageHero>
      <section className="bg-white py-16 lg:py-24">
        <div className="container-x max-w-4xl">
          <h2 className="text-2xl font-extrabold sm:text-3xl">Cooling Needs in the {ind.name}</h2>
          {ind.intro.map((p) => <p key={p.slice(0, 20)} className="mt-4 leading-relaxed text-muted">{p}</p>)}
          <h2 className="mt-12 text-2xl font-extrabold">Typical Requirements</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">{ind.needs.map((n) => (<li key={n} className="flex gap-3 rounded-xl bg-surface p-4 text-sm"><CheckCircle2 className="mt-0.5 shrink-0 text-brand" size={18} aria-hidden="true" /><span>{n}</span></li>))}</ul>
          {ind.temperature && (<><h2 className="mt-12 text-2xl font-extrabold">Recommended Temperature Ranges</h2>
          <p className="mt-4 leading-relaxed text-muted">{ind.temperature}</p></>)}
          {ind.planning && (<><h2 className="mt-12 text-2xl font-extrabold">How to Plan Your Cooling System</h2>
          <p className="mt-4 leading-relaxed text-muted">{ind.planning}</p></>)}
          {ind.faqs.length > 0 && (<><h2 className="mb-5 mt-12 text-2xl font-extrabold">Frequently Asked Questions</h2>
          <FAQAccordion items={ind.faqs} idPrefix={ind.slug} /></>)}
        </div>
      </section>
      {rel.length > 0 && <section className="bg-surface py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Relevant Services" title={`Services for the ${ind.name}`} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{rel.map((s) => <ServiceCard key={s.slug} s={s} />)}</div>
        </div>
      </section>}
      <CTA />
    </PageShell>
  );
}
