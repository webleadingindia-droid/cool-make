"use client";
import { useState } from "react";
import Image from "next/image";
import type { Project } from "@/lib/types";

export default function ProjectsGrid({ projects }: { projects: Project[] }) {
  const projectFilters = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const [filter, setFilter] = useState<string>("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  return (
    <>
      <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Project filters">
        {projectFilters.map((f) => (
          <button key={f} role="tab" aria-selected={filter === f} onClick={() => setFilter(f)} className={`min-h-[44px] rounded-full px-5 text-sm font-semibold transition ${filter === f ? "bg-brand text-white" : "bg-white text-navy hover:text-brand"}`}>{f}</button>
        ))}
      </div>
      <div className="mt-10 grid auto-rows-[240px] gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <figure key={p.id || p.title} className={`group relative overflow-hidden rounded-3xl ${filter === "All" ? p.span : ""}`}>
            <Image src={p.image} alt={`${p.title} – COLD MAKE project category`} fill sizes="(min-width:1024px) 400px, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white"><span className="rounded-full bg-accent px-3 py-1 text-xs font-bold">{p.category}</span><h3 className="mt-2 text-lg font-bold">{p.title}</h3></figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
