"use client";
import { useState } from "react";
import Image from "next/image";
import { projects, projectFilters } from "@/data/projects";
import Reveal from "./Reveal";

export default function Projects() {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]>("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  return (
    <section id="projects" className="bg-surface py-20 lg:py-28">
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Projects</span>
          <h2 className="h2">Our Featured Projects</h2>
          <p className="mt-4 text-muted">Project categories we work in. Detailed case studies can be added as your portfolio grows.</p>
        </Reveal>
        <div className="mt-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Project filters">
          {projectFilters.map((f) => (
            <button key={f} role="tab" aria-selected={filter === f} onClick={() => setFilter(f)}
              className={`min-h-[44px] rounded-full px-5 text-sm font-semibold transition ${filter === f ? "bg-brand text-white shadow-glow" : "bg-white text-navy hover:text-brand"}`}>{f}</button>
          ))}
        </div>
        <div className="mt-10 grid auto-rows-[240px] gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <figure key={p.title} className={`group relative overflow-hidden rounded-3xl ${filter === "All" ? p.span : ""}`}>
              <Image src={p.image} alt={`${p.title} project category illustration`} fill sizes="(min-width:1024px) 400px, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white">
                <span className="rounded-full bg-brand px-3 py-1 text-xs font-bold">{p.category}</span>
                <h3 className="mt-2 text-lg font-bold">{p.title}</h3>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
