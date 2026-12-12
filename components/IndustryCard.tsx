import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Industry } from "@/data/industries";
import Icon from "./Icon";

export default function IndustryCard({ ind }: { ind: Industry }) {
  return (
    <Link href={`/industries/${ind.slug}`} className="group flex h-full items-start gap-4 rounded-2xl border border-slate-200 bg-surface p-6 transition duration-300 hover:border-brand hover:bg-brand-light">
      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white text-brand shadow-sm transition group-hover:bg-brand group-hover:text-white"><Icon name={ind.icon} size={26} /></span>
      <span>
        <span className="block font-bold">{ind.name}</span>
        <span className="mt-1 block text-sm text-muted">{ind.short}</span>
        <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand">Learn more <ArrowUpRight size={14} aria-hidden="true" /></span>
      </span>
    </Link>
  );
}
