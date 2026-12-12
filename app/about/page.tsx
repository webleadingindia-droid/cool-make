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
import { processSteps } from "@/data/services";

export const metadata: Metadata = {
  title: "About COLD MAKE | Industrial Refrigeration & Cooling Partner",
  description: "Learn about COLD MAKE: a refrigeration, cold storage, HVAC and cooling solutions provider focused on customized systems, installation, maintenance and technical support.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <PageShell>
      <PageHero eyebrow="About Us" title="About COLD MAKE" text="A refrigeration, cold storage and cooling solutions provider focused on practical, well-installed systems and dependable support." crumbs={[{ label: "About Us" }]} />
      <AboutSplit showCta={false} />
      <section className="bg-surface py-20">
        <div className="container-x max-w-4xl">
          <h2 className="h2">What We Do</h2>
          <p className="mt-5 leading-relaxed text-muted">COLD MAKE works across the full lifecycle of cooling and refrigeration systems: understanding your requirement, planning the right solution, installing and commissioning it, and supporting it through maintenance. Our services cover <Link className="text-brand underline" href="/services/cold-storage-solutions">cold storage</Link>, <Link className="text-brand underline" href="/services/cold-room-installation">cold rooms</Link>, <Link className="text-brand underline" href="/services/commercial-refrigeration">commercial refrigeration</Link>, <Link className="text-brand underline" href="/services/industrial-cooling-systems">industrial cooling</Link>, <Link className="text-brand underline" href="/services/hvac-installation">HVAC</Link>, air conditioning, chillers and <Link className="text-brand underline" href="/services/annual-maintenance-contracts">annual maintenance contracts</Link>.</p>
          <h2 className="h2 mt-12">Our Approach</h2>
          <p className="mt-5 leading-relaxed text-muted">Every facility and business is different. We begin by understanding what you are cooling, how your operation runs and what constraints you have. We then discuss options in clear technical language, so you can make informed decisions. Our focus is on well-matched equipment, careful installation and maintenance that keeps systems performing.</p>
        </div>
      </section>
      <section className="bg-white py-20">
        <div className="container-x">
          <SectionHeading eyebrow="How We Work" title="From Requirement to Reliable Cooling" />
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((s, i) => (
              <li key={s.t} className="rounded-2xl border border-slate-200 bg-surface p-6">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-brand font-bold text-white">{i + 1}</span>
                <h3 className="mt-4 font-bold">{s.t}</h3><p className="mt-2 text-sm text-muted">{s.d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 text-center"><Link href="/services" className="btn-teal">Explore Our Services <ArrowRight size={16} aria-hidden="true" /></Link></div>
        </div>
      </section>
      <WhyChooseUs />
      <Highlights />
      <CTA />
    </PageShell>
  );
}
