import Image from "next/image";
import Link from "next/link";
import { Factory, Store, Cpu, Wrench, ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

const blocks = [
  { icon: Factory, title: "Industrial Solutions", text: "Cooling and refrigeration for industrial facilities." },
  { icon: Store, title: "Commercial Cooling", text: "Reliable systems for commercial establishments." },
  { icon: Cpu, title: "Technical Expertise", text: "Technical support from planning to commissioning." },
  { icon: Wrench, title: "Maintenance Support", text: "Servicing to keep your equipment performing." },
];
export default function AboutSplit({ showCta = true }: { showCta?: boolean }) {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card">
            <Image src="/images/about.jpg" alt="Insulated cold room with refrigeration unit" fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover" />
          </div>
        </Reveal>
        <Reveal delay={100}>
          <span className="eyebrow">About COLD MAKE</span>
          <h2 className="h2">Your Trusted Partner for Industrial Cooling Solutions</h2>
          <p className="mt-5 leading-relaxed text-muted">COLD MAKE focuses on refrigeration, cold storage, cooling systems and HVAC solutions for businesses and industries. From industrial cooling and commercial refrigeration to cold storage systems, we help you plan, install and maintain the right setup for your requirements.</p>
          <p className="mt-4 leading-relaxed text-muted">We support customized cooling requirements with installation, maintenance and dependable technical support, so your operation can keep its temperature-sensitive products and spaces under control.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {blocks.map((b) => (
              <div key={b.title} className="rounded-2xl border border-slate-200 bg-surface p-5 transition hover:-translate-y-1 hover:border-brand/40 hover:shadow-card">
                <b.icon className="text-brand" size={26} aria-hidden="true" />
                <h3 className="mt-3 font-bold">{b.title}</h3>
                <p className="mt-1 text-sm text-muted">{b.text}</p>
              </div>
            ))}
          </div>
          {showCta && <Link href="/about" className="btn-primary mt-9">More About Us <ArrowRight size={16} aria-hidden="true" /></Link>}
        </Reveal>
      </div>
    </section>
  );
}
