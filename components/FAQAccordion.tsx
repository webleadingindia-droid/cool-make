"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FAQAccordion({ items, idPrefix = "faq" }: { items: { q: string; a: string }[]; idPrefix?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className={`rounded-2xl border bg-white transition ${isOpen ? "border-brand shadow-card" : "border-slate-200"}`}>
            <h3>
              <button type="button" id={`${idPrefix}-btn-${i}`} aria-expanded={isOpen} aria-controls={`${idPrefix}-panel-${i}`} onClick={() => setOpen(isOpen ? null : i)} className="flex min-h-[56px] w-full items-center justify-between gap-4 px-6 py-4 text-left font-bold">
                {f.q}<ChevronDown aria-hidden="true" className={`shrink-0 text-brand transition ${isOpen ? "rotate-180" : ""}`} />
              </button>
            </h3>
            <div id={`${idPrefix}-panel-${i}`} role="region" aria-labelledby={`${idPrefix}-btn-${i}`} className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="overflow-hidden"><p className="px-6 pb-5 leading-relaxed text-muted">{f.a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
