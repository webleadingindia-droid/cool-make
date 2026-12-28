import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import Logo from "./Logo";
import { phoneHref } from "@/lib/site";
import type { Settings } from "@/lib/types";

export default function Footer({ general, footer }: { general: Settings["general"]; footer: Settings["footer"] }) {
  return (
    <footer className="bg-[#041f22] pt-16 text-white/70">
      <div className="container-x grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
        <div><Link href="/" aria-label={`${general.name} home`}><Logo src={general.logo} alt={general.name} full /></Link><p className="mt-5 text-sm leading-relaxed">{footer.description}</p></div>
        <div><h3 className="mb-4 font-bold text-white">Quick Links</h3><ul className="space-y-2.5 text-sm">{footer.quickLinks.map((l) => <li key={l.label + l.href}><Link href={l.href} className="transition hover:text-brand-bright">{l.label}</Link></li>)}</ul></div>
        <div><h3 className="mb-4 font-bold text-white">Our Services</h3><ul className="space-y-2.5 text-sm">{footer.serviceLinks.map((l) => <li key={l.label + l.href}><Link href={l.href} className="transition hover:text-brand-bright">{l.label}</Link></li>)}</ul></div>
        <div><h3 className="mb-4 font-bold text-white">Contact Information</h3>
          <ul className="space-y-3 text-sm">
            <li><a href={phoneHref(general.phone)} className="flex items-center gap-2 hover:text-brand-bright"><Phone size={16} className="text-brand-bright" aria-hidden="true" />{general.phone}</a></li>
            <li><a href={`mailto:${general.email}`} className="flex items-start gap-2 break-all hover:text-brand-bright"><Mail size={16} className="mt-0.5 shrink-0 text-brand-bright" aria-hidden="true" />{general.email}</a></li>
            <li className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-brand-bright" aria-hidden="true" />{general.address}</li>
          </ul></div>
      </div>
      <div className="border-t border-white/10 py-6"><div className="container-x flex flex-col items-center justify-between gap-3 text-sm sm:flex-row">
        <p>{general.copyright}</p>
        <div className="flex gap-5"><Link href="/privacy-policy" className="hover:text-brand-bright">Privacy Policy</Link><Link href="/terms-and-conditions" className="hover:text-brand-bright">Terms &amp; Conditions</Link></div>
      </div></div>
    </footer>
  );
}
