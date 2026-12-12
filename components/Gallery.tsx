"use client";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { galleryImages } from "@/data/projects";
import Reveal from "./Reveal";

export default function Gallery() {
  const [idx, setIdx] = useState<number | null>(null);
  const n = galleryImages.length;
  const close = useCallback(() => setIdx(null), []);
  const prev = useCallback(() => setIdx((i) => (i === null ? i : (i - 1 + n) % n)), [n]);
  const next = useCallback(() => setIdx((i) => (i === null ? i : (i + 1) % n)), [n]);

  useEffect(() => {
    if (idx === null) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); if (e.key === "ArrowLeft") prev(); if (e.key === "ArrowRight") next(); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [idx, close, prev, next]);

  return (
    <section id="gallery" className="bg-navy py-20 text-white lg:py-28">
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Gallery</span>
          <h2 className="h2">Installation &amp; Work Gallery</h2>
          <p className="mt-4 text-white/65">Cold storage, industrial refrigeration, HVAC, cooling equipment and maintenance work.</p>
        </Reveal>
        <div className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4">
          {galleryImages.map((g, i) => (
            <button key={g.src} type="button" onClick={() => setIdx(i)} aria-label={`Open image: ${g.alt}`}
              className={`group relative mb-5 block w-full overflow-hidden rounded-2xl ${g.h}`}>
              <Image src={g.src} alt={g.alt} fill sizes="(min-width:1024px) 300px, 50vw" className="object-cover transition duration-500 group-hover:scale-105" />
              <span className="absolute inset-0 grid place-items-center bg-navy/50 opacity-0 transition group-hover:opacity-100"><ZoomIn aria-hidden="true" /></span>
            </button>
          ))}
        </div>
      </div>
      {idx !== null && (
        <div role="dialog" aria-modal="true" aria-label="Image gallery" className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4" onClick={close}>
          <button aria-label="Close" onClick={close} className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-white/10 hover:bg-white/20"><X /></button>
          <button aria-label="Previous image" onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-2 grid h-12 w-12 place-items-center rounded-full bg-white/10 hover:bg-white/20 sm:left-6"><ChevronLeft /></button>
          <div className="relative h-[70vh] w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <Image src={galleryImages[idx].src} alt={galleryImages[idx].alt} fill sizes="900px" className="rounded-2xl object-contain" />
            <p className="absolute -bottom-9 left-0 right-0 text-center text-sm text-white/70">{galleryImages[idx].alt} · {idx + 1} / {n}</p>
          </div>
          <button aria-label="Next image" onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-2 grid h-12 w-12 place-items-center rounded-full bg-white/10 hover:bg-white/20 sm:right-6"><ChevronRight /></button>
        </div>
      )}
    </section>
  );
}
