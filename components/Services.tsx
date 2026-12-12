import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import Icon from "./Icon";
import Reveal from "./Reveal";
import EnquiryButton from "./EnquiryButton";

export default function Services() {
  return (
    <section id="services" className="bg-surface py-20 lg:py-28">
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Our Services</span>
          <h2 className="h2">Comprehensive Cooling &amp; Refrigeration Services</h2>
          <p className="mt-4 text-muted">From cold rooms to industrial chillers, we cover installation, maintenance and customized refrigeration solutions.</p>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 80}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1.5 hover:shadow-card">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={s.image} alt={`${s.title} illustration`} fill sizes="(min-width:1024px) 380px, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute bottom-3 left-3 grid h-11 w-11 place-items-center rounded-xl bg-brand text-white shadow-glow"><Icon name={s.icon} size={22} /></span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.description}</p>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <Link href={`/services#${s.slug}`} className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">Learn More <ArrowUpRight size={15} aria-hidden="true" /></Link>
                    <EnquiryButton service={s.title} />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link href="/services" className="btn-primary">View All Services <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
