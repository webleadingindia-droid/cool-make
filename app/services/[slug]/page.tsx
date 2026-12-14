import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Phone, MessageCircle } from "lucide-react";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import FAQAccordion from "@/components/FAQAccordion";
import ServiceCard from "@/components/ServiceCard";
import SectionHeading from "@/components/SectionHeading";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import Icon from "@/components/Icon";
import { getSettings, getServices, getService, getIndustries } from "@/lib/content";
import { phoneHref, whatsappLink, siteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = true;
export async function generateStaticParams() { return (await getServices()).map((s) => ({ slug: s.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = await getService((await params).slug);
  if (!s) return {};
  return {
    title: s.metaTitle, description: s.metaDescription, alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: s.metaTitle, description: s.metaDescription, url: `/services/${s.slug}`, type: "website", images: s.image ? [{ url: s.image }] : undefined },
    twitter: { card: "summary_large_image", title: s.metaTitle, description: s.metaDescription },
  };
}

export default async function ServicePage({ params }: Props) {
  const s = await getService((await params).slug);
  if (!s) notFound();
  const [{ general, process: processCfg }, services, industries] = await Promise.all([getSettings(), getServices(), getIndustries()]);
  const processSteps = processCfg.steps;
  const related = services.filter((x) => x.slug !== s.slug).slice(0, 3);
  const relatedIndustries = industries.filter((i) => i.solutions.includes(s.slug));
  const base = siteUrl(general);
  const url = `${base}/services/${s.slug}`;
  return (
    <PageShell>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: s.title, description: s.metaDescription, url, provider: { "@type": "LocalBusiness", name: general.name, telephone: general.phone, email: general.email } }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ name: "Home", u: base }, { name: "Services", u: `${base}/services` }, { name: s.title, u: url }].map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.u })) }} />
      <PageHero eyebrow="Service" title={s.title} text={s.short} crumbs={[{ label: "Services", href: "/services" }, { label: s.title }]}>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href={`/contact?service=${s.slug}`} className="btn-primary">Get a Free Quote</Link>
          <a href={phoneHref(general.phone)} className="btn-ghost"><Phone size={16} aria-hidden="true" />{general.phone}</a>
        </div>
      </PageHero>

      <section className="bg-white py-16 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-3">
          <article className="lg:col-span-2">
            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl shadow-card">
              <Image src={s.image || "/images/hero.jpg"} alt={`${s.title} – ${general.name}`} fill priority sizes="(min-width:1024px) 760px, 100vw" className="object-cover" />
            </div>
            <h2 className="mt-10 text-2xl font-extrabold sm:text-3xl">{s.title} from COLD MAKE</h2>
            {s.intro.map((p) => (<p key={p.slice(0, 20)} className="mt-4 leading-relaxed text-muted">{p}</p>))}

            <h2 className="mt-12 text-2xl font-extrabold">What We Offer</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {s.offerings.map((o) => (<li key={o} className="flex gap-3 rounded-xl bg-surface p-4 text-sm"><CheckCircle2 className="mt-0.5 shrink-0 text-brand" size={18} aria-hidden="true" /><span>{o}</span></li>))}
            </ul>

            <h2 className="mt-12 text-2xl font-extrabold">Typical Applications</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {s.applications.map((a) => (<li key={a} className="rounded-full bg-brand-light px-4 py-2 text-sm font-semibold text-navy">{a}</li>))}
            </ul>

            {s.planning.length > 0 && (<>
            <h2 className="mt-12 text-2xl font-extrabold">What We Consider While Planning</h2>
            <p className="mt-4 text-muted">Every project starts with a clear understanding of your needs. Typical points we discuss with you:</p>
            <ul className="mt-4 list-disc space-y-2 pl-6 text-muted">{s.planning.map((p) => <li key={p}>{p}</li>)}</ul></>)}

            <h2 className="mt-12 text-2xl font-extrabold">Key Benefits</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {s.benefits.map((b) => (<div key={b.t} className="rounded-2xl border border-slate-200 p-5"><h3 className="font-bold">{b.t}</h3><p className="mt-1 text-sm text-muted">{b.d}</p></div>))}
            </div>

            <h2 className="mt-12 text-2xl font-extrabold">Our Process</h2>
            <ol className="mt-5 space-y-4">
              {processSteps.map((p, i) => (<li key={i} className="flex gap-4"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand font-bold text-white">{i + 1}</span><span><span className="block font-bold">{p.t}</span><span className="text-sm text-muted">{p.d}</span></span></li>))}
            </ol>

            <h2 className="mt-12 text-2xl font-extrabold">{s.title}: Frequently Asked Questions</h2>
            <div className="mt-5"><FAQAccordion items={s.faqs} idPrefix={`svc-${s.slug}`} /></div>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl bg-navy p-7 text-white">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-bright/15 text-brand-bright"><Icon name={s.icon} size={24} /></span>
              <h2 className="mt-4 text-xl font-extrabold">Request a Quote</h2>
              <p className="mt-2 text-sm text-white/70">Tell us about your requirement for {s.title.toLowerCase()} and we will get back to you.</p>
              <div className="mt-5 grid gap-3">
                <Link href={`/contact?service=${s.slug}`} className="btn-primary">Send Enquiry</Link>
                <a href={phoneHref(general.phone)} className="btn-ghost"><Phone size={16} aria-hidden="true" />{general.phone}</a>
                <a href={whatsappLink(general, `Hello ${general.name}, I would like to enquire about ${s.title}.`)} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-white"><MessageCircle size={16} aria-hidden="true" />WhatsApp</a>
              </div>
            </div>
            {relatedIndustries.length > 0 && (
              <div className="rounded-3xl border border-slate-200 p-7">
                <h2 className="font-extrabold">Industries We Support</h2>
                <ul className="mt-3 space-y-2 text-sm">{relatedIndustries.map((i) => (<li key={i.slug}><Link className="text-brand hover:underline" href={`/industries/${i.slug}`}>{i.name}</Link></li>))}</ul>
              </div>
            )}
          </aside>
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Related Services" title="You May Also Need" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((r) => <ServiceCard key={r.slug} s={r} />)}</div>
        </div>
      </section>
      <CTA />
    </PageShell>
  );
}
