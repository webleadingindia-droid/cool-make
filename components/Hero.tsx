import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, ThermometerSnowflake, ShieldCheck, Wrench } from "lucide-react";
import { SITE } from "@/data/site";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy pt-[72px] text-white">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-brand/25 blur-3xl" />
      <div className="container-x relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <span className="eyebrow eyebrow-dark">Industrial Refrigeration · Cold Storage · HVAC</span>
          <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl">
            Advanced Cold Storage <span className="text-brand-bright">&amp; Cooling</span> Solutions
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">Reliable Industrial Refrigeration, Cold Storage &amp; HVAC Solutions Engineered for Your Business.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/services" className="btn-primary">Explore Our Services <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link href="/contact" className="btn-ghost">Get a Free Consultation</Link>
          </div>
          <a href={SITE.phoneHref} className="mt-7 inline-flex items-center gap-3 text-white/90 transition hover:text-brand-bright">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-white/10"><Phone size={18} aria-hidden="true" /></span>
            <span><span className="block text-xs uppercase tracking-widest text-white/50">Call us</span><span className="font-bold">{SITE.phone}</span></span>
          </a>
        </div>
        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
            <Image src="/images/hero.jpg" alt="Cold storage warehouse with refrigeration infrastructure" fill priority sizes="(min-width:1024px) 600px, 100vw" className="object-cover" />
          </div>
          <div className="absolute -left-3 top-8 hidden items-center gap-3 rounded-2xl bg-white p-3 pr-5 text-ink shadow-card sm:flex lg:-left-8"><span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-light text-brand"><ThermometerSnowflake size={20} aria-hidden="true" /></span><span className="text-sm font-bold">Cold Storage</span></div>
          <div className="absolute -right-3 top-1/2 hidden items-center gap-3 rounded-2xl bg-white p-3 pr-5 text-ink shadow-card sm:flex lg:-right-6"><span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-light text-brand"><ShieldCheck size={20} aria-hidden="true" /></span><span className="text-sm font-bold">Installation Support</span></div>
          <div className="absolute -bottom-4 left-8 hidden items-center gap-3 rounded-2xl bg-white p-3 pr-5 text-ink shadow-card sm:flex"><span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-light text-brand"><Wrench size={20} aria-hidden="true" /></span><span className="text-sm font-bold">Maintenance Services</span></div>
        </div>
      </div>
    </section>
  );
}
