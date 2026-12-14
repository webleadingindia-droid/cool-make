import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import AboutSplit from "@/components/AboutSplit";
import WhyChooseUs from "@/components/WhyChooseUs";
import Highlights from "@/components/Highlights";
import CTA from "@/components/CTA";
import SectionHeading from "@/components/SectionHeading";
import { RichText, paragraphs } from "@/components/Rich";
import { getSettings } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { page_about: p } = await getSettings();
  return { title: p.metaTitle, description: p.metaDescription, alternates: { canonical: "/about" } };
}

export default async function About() {
  const { page_about: p, process } = await getSettings();
  return (
    <PageShell>
      <PageHero eyebrow={p.eyebrow} title={p.title} text={p.text} crumbs={[{ label: "About Us" }]} />
      <AboutSplit showCta={false} />
      <section className="bg-surface py-20">
        <div className="container-x max-w-4xl">
          <h2 className="h2">{p.whatWeDoTitle}</h2>
          {paragraphs(p.whatWeDoText).map((t, i) => <p key={i} className="mt-5 leading-relaxed text-muted"><RichText text={t} /></p>)}
          <h2 className="h2 mt-12">{p.approachTitle}</h2>
          {paragraphs(p.approachText).map((t, i) => <p key={i} className="mt-5 leading-relaxed text-muted"><RichText text={t} /></p>)}
        </div>
      </section>
      <section className="bg-white py-20">
        <div className="container-x">
          <SectionHeading eyebrow={p.processEyebrow} title={p.processTitle} />
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {process.steps.map((s, i) => (
              <li key={i} className="rounded-2xl border border-slate-200 bg-surface p-6">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-brand font-bold text-white">{i + 1}</span>
                <h3 className="mt-4 font-bold">{s.t}</h3><p className="mt-2 text-sm text-muted">{s.d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 text-center"><Link href="/services" className="btn-teal">{p.processButton} <ArrowRight size={16} aria-hidden="true" /></Link></div>
        </div>
      </section>
      <WhyChooseUs />
      <Highlights />
      <CTA />
    </PageShell>
  );
}
