import Link from "next/link";
import { Phone } from "lucide-react";
import { getSettings } from "@/lib/content";
import { phoneHref } from "@/lib/site";

export default async function CTA() {
  const { cta, general } = await getSettings();
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white lg:py-24">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-brand/30 blur-3xl" />
      <div className="container-x relative text-center">
        <h2 className="mx-auto max-w-3xl text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">{cta.title}</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-white/70">{cta.text}</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/contact" className="btn-primary">{cta.primaryLabel}</Link>
          <a href={phoneHref(general.phone)} className="btn-ghost"><Phone size={16} aria-hidden="true" />{cta.callLabel}</a>
        </div>
      </div>
    </section>
  );
}
