import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

export default function PageHero({ eyebrow, title, text, crumbs, children }: { eyebrow?: string; title: string; text?: string; crumbs: { label: string; href?: string }[]; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-navy pb-16 pt-32 text-white sm:pt-36">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand/30 blur-3xl" />
      <div className="container-x relative">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1 text-sm text-white/60">
          <Link href="/" className="hover:text-white">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1"><ChevronRight size={14} aria-hidden="true" />{c.href ? <Link href={c.href} className="hover:text-white">{c.label}</Link> : <span className="text-white">{c.label}</span>}</span>
          ))}
        </nav>
        {eyebrow && <span className="eyebrow eyebrow-dark">{eyebrow}</span>}
        <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">{title}</h1>
        {text && <p className="mt-5 max-w-2xl text-lg text-white/75">{text}</p>}
        {children}
      </div>
    </section>
  );
}
