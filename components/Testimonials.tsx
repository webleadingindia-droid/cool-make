import Image from "next/image";
import { Quote, User } from "lucide-react";
import Reveal from "./Reveal";
import { getSettings, getTestimonials } from "@/lib/content";

export default async function Testimonials() {
  const [{ home }, items] = await Promise.all([getSettings(), getTestimonials()]);
  if (items.length === 0) return null;
  return (
    <section id="testimonials" className="bg-white py-20 lg:py-28">
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">{home.testimonialsEyebrow}</span>
          <h2 className="h2">{home.testimonialsTitle}</h2>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {items.map((t, i) => (
            <Reveal key={t.id || i} delay={(i % 3) * 80}>
              <figure className="relative h-full rounded-3xl border border-slate-200 bg-surface p-8 transition hover:shadow-card">
                <Quote className="text-brand/30" size={40} aria-hidden="true" />
                {t.sample && <span className="absolute right-6 top-6 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">Sample content</span>}
                <blockquote className="mt-4 leading-relaxed text-ink/80">{t.text}</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  {t.photo
                    ? <span className="relative h-12 w-12 overflow-hidden rounded-full"><Image src={t.photo} alt={t.name} fill sizes="48px" className="object-cover" /></span>
                    : <span className="grid h-12 w-12 place-items-center rounded-full bg-brand-light text-brand"><User size={22} aria-hidden="true" /></span>}
                  <span><span className="block font-bold">{t.name}</span><span className="text-sm text-muted">{t.role}</span></span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
