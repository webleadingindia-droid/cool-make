import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import Icon from "./Icon";
import { getSettings } from "@/lib/content";
import { imgSrc } from "@/lib/site";

export default async function AboutSplit({ showCta = true }: { showCta?: boolean }) {
  const { about_split: a } = await getSettings();
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card">
            <Image src={imgSrc(a.image, "/images/about.jpg")} alt={a.imageAlt} fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover" />
          </div>
        </Reveal>
        <Reveal delay={100}>
          <span className="eyebrow">{a.eyebrow}</span>
          <h2 className="h2">{a.title}</h2>
          {a.paragraphs.map((p, i) => <p key={i} className={`${i === 0 ? "mt-5" : "mt-4"} leading-relaxed text-muted`}>{p}</p>)}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {a.blocks.map((b, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 bg-surface p-5 transition hover:-translate-y-1 hover:border-brand/40 hover:shadow-card">
                <Icon name={b.icon} className="text-brand" size={26} />
                <h3 className="mt-3 font-bold">{b.title}</h3>
                <p className="mt-1 text-sm text-muted">{b.text}</p>
              </div>
            ))}
          </div>
          {showCta && <Link href="/about" className="btn-primary mt-9">{a.buttonLabel} <ArrowRight size={16} aria-hidden="true" /></Link>}
        </Reveal>
      </div>
    </section>
  );
}
