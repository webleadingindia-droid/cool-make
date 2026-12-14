import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import IndustryCard from "@/components/IndustryCard";
import CTA from "@/components/CTA";
import { paragraphs } from "@/components/Rich";
import { getSettings, getIndustries } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { page_industries: p } = await getSettings();
  return { title: p.metaTitle, description: p.metaDescription, alternates: { canonical: "/industries" } };
}

export default async function IndustriesPage() {
  const [{ page_industries: p }, industries] = await Promise.all([getSettings(), getIndustries()]);
  return (
    <PageShell>
      <PageHero eyebrow={p.eyebrow} title={p.title} text={p.text} crumbs={[{ label: "Industries" }]} />
      <section className="bg-white py-16 lg:py-24"><div className="container-x grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{industries.map((i) => <IndustryCard key={i.slug} ind={i} />)}</div></section>
      {p.extra.length > 0 && (
        <section className="bg-surface py-16"><div className="container-x max-w-4xl space-y-4 leading-relaxed text-muted">
          {p.extra.map((b, i) => (
            <div key={i} className="space-y-4">
              <h2 className={`text-2xl font-extrabold text-ink ${i === 0 ? "sm:text-3xl" : "pt-6"}`}>{b.h}</h2>
              {paragraphs(b.p).map((t, j) => <p key={j}>{t}</p>)}
            </div>
          ))}
        </div></section>
      )}
      <CTA />
    </PageShell>
  );
}
