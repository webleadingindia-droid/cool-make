import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/lib/types";
import Icon from "./Icon";

export default function ServiceCard({ s }: { s: Service }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1.5 hover:shadow-card">
      <Link href={`/services/${s.slug}`} className="relative block aspect-[16/10] overflow-hidden" aria-label={s.title}>
        <Image src={s.image || "/images/hero.jpg"} alt={`${s.title} by COLD MAKE`} fill sizes="(min-width:1024px) 380px, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
        <span className="absolute bottom-3 left-3 grid h-11 w-11 place-items-center rounded-xl bg-brand text-white shadow-lg"><Icon name={s.icon} size={22} /></span>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold"><Link href={`/services/${s.slug}`} className="hover:text-brand">{s.title}</Link></h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.short}</p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <Link href={`/services/${s.slug}`} className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">Learn More <ArrowUpRight size={15} aria-hidden="true" /></Link>
          <Link href={`/contact?service=${s.slug}`} className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent-dark">Get Enquiry</Link>
        </div>
      </div>
    </article>
  );
}
