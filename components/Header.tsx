"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import Logo from "./Logo";
import { phoneHref } from "@/lib/site";
import type { Link as NavLink, Settings } from "@/lib/types";

export default function Header({ general, nav }: { general: Settings["general"]; nav: NavLink[] }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const isActive = (href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(href + "/"));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${scrolled || open ? "bg-navy/95 shadow-lg backdrop-blur" : "bg-transparent"}`}>
      <div className="container-x flex h-[72px] items-center justify-between">
        <Link href="/" aria-label={`${general.name} home`}><Logo src={general.logo} alt={general.name} /></Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={isActive(n.href) ? "page" : undefined} className={`rounded-full px-3.5 py-2 text-sm font-medium transition ${isActive(n.href) ? "bg-white/10 text-brand-bright" : "text-white/80 hover:text-white"}`}>{n.label}</Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <a href={phoneHref(general.phone)} className="btn-ghost !min-h-[42px] !px-5"><Phone size={16} aria-hidden="true" />Call Now</a>
          <Link href="/contact" className="btn-primary !min-h-[42px] !px-5">Get a Quote</Link>
        </div>
        <button className="grid h-11 w-11 place-items-center rounded-lg text-white lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="container-x max-h-[calc(100vh-72px)] overflow-y-auto pb-8 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className={`border-b border-white/10 py-4 text-lg font-semibold ${isActive(n.href) ? "text-brand-bright" : "text-white"}`}>{n.label}</Link>
            ))}
          </nav>
          <div className="mt-6 grid gap-3">
            <a href={phoneHref(general.phone)} className="btn-ghost"><Phone size={16} aria-hidden="true" />Call Now</a>
            <Link href="/contact" className="btn-primary">Get a Quote</Link>
          </div>
        </div>
      )}
    </header>
  );
}
