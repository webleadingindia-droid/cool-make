import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageShell from "@/components/PageShell";
import Hero from "@/components/Hero";
import AboutSplit from "@/components/AboutSplit";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import IndustryCard from "@/components/IndustryCard";
import WhyChooseUs from "@/components/WhyChooseUs";
import Highlights from "@/components/Highlights";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Reveal from "@/components/Reveal";
import { getSettings, getServices, getIndustries } from "@/lib/content";

export default async function Home() {
  const [{ home }, services, industries] = await Promise.all([getSettings(), getServices(), getIndustries()]);
  return (
    <PageShell>
      <Hero />
      <AboutSplit />
      <section className="bg-surface py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading eyebrow={home.servicesEyebrow} title={home.servicesTitle} text={home.servicesText} />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (<Reveal key={s.slug} delay={(i % 3) * 80}><ServiceCard s={s} /></Reveal>))}
          </div>
          <div className="mt-12 text-center"><Link href="/services" className="btn-primary">{home.servicesButton} <ArrowRight size={16} aria-hidden="true" /></Link></div>
        </div>
      </section>
      <WhyChooseUs />
      <section className="bg-white py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading eyebrow={home.industriesEyebrow} title={home.industriesTitle} text={home.industriesText} />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind, i) => (<Reveal key={ind.slug} delay={(i % 3) * 80}><IndustryCard ind={ind} /></Reveal>))}
          </div>
        </div>
      </section>
      <Highlights />
      <Testimonials />
      <CTA />
    </PageShell>
  );
}
