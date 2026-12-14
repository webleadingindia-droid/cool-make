import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import Icon from "./Icon";
import { getSettings } from "@/lib/content";
import { imgSrc, phoneHref } from "@/lib/site";

const badgePos = [
  "absolute -left-3 top-8 hidden items-center gap-3 rounded-2xl bg-white p-3 pr-5 text-ink shadow-card sm:flex lg:-left-8",
  "absolute -right-3 top-1/2 hidden items-center gap-3 rounded-2xl bg-white p-3 pr-5 text-ink shadow-card sm:flex lg:-right-6",
  "absolute -bottom-4 left-8 hidden items-center gap-3 rounded-2xl bg-white p-3 pr-5 text-ink shadow-card sm:flex",
];

export default async function Hero() {
  const { hero, general } = await getSettings();
  return (
    <section className="relative overflow-hidden bg-navy pt-[72px] text-white">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-brand/25 blur-3xl" />
      <div className="container-x relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <span className="eyebrow eyebrow-dark">{hero.eyebrow}</span>
          <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl">
            {hero.titleStart} <span className="text-brand-bright">{hero.titleHighlight}</span> {hero.titleEnd}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">{hero.text}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href={hero.primaryHref} className="btn-primary">{hero.primaryLabel} <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link href={hero.secondaryHref} className="btn-ghost">{hero.secondaryLabel}</Link>
          </div>
          <a href={phoneHref(general.phone)} className="mt-7 inline-flex items-center gap-3 text-white/90 transition hover:text-brand-bright">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-white/10"><Phone size={18} aria-hidden="true" /></span>
            <span><span className="block text-xs uppercase tracking-widest text-white/50">{hero.callLabel}</span><span className="font-bold">{general.phone}</span></span>
          </a>
        </div>
        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
            <Image src={imgSrc(hero.image)} alt={hero.imageAlt} fill priority sizes="(min-width:1024px) 600px, 100vw" className="object-cover" />
          </div>
          {hero.badges.slice(0, 3).map((b, i) => (
            <div key={i} className={badgePos[i]}>
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-light text-brand"><Icon name={b.icon} size={20} /></span>
              <span className="text-sm font-bold">{b.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
