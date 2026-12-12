import Link from "next/link";
import { Phone, Mail } from "lucide-react";
import Logo from "./Logo";
import { SITE } from "@/data/site";

const quick = [["Home", "/"], ["About Us", "/about"], ["Services", "/services"], ["Industries", "/industries"], ["Projects", "/projects"], ["Gallery", "/gallery"], ["FAQ", "/faq"], ["Contact", "/contact"]];
const svc = [["Cold Storage", "/services/cold-storage-solutions"], ["Cold Room Installation", "/services/cold-room-installation"], ["Industrial Refrigeration", "/services/industrial-cooling-systems"], ["Commercial Cooling", "/services/commercial-refrigeration"], ["HVAC Solutions", "/services/hvac-installation"], ["Maintenance Services", "/services/refrigeration-system-maintenance"], ["AMC Plans", "/services/annual-maintenance-contracts"]];

export default function Footer() {
  return (
    <footer className="bg-[#041f22] pt-16 text-white/70">
      <div className="container-x grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
        <div><Link href="/" aria-label="COLD MAKE home"><Logo /></Link><p className="mt-5 text-sm leading-relaxed">Industrial refrigeration, cold storage, HVAC and cooling solutions for businesses and industries.</p></div>
        <div><h3 className="mb-4 font-bold text-white">Quick Links</h3><ul className="space-y-2.5 text-sm">{quick.map(([l, h]) => <li key={l}><Link href={h} className="transition hover:text-brand-bright">{l}</Link></li>)}</ul></div>
        <div><h3 className="mb-4 font-bold text-white">Our Services</h3><ul className="space-y-2.5 text-sm">{svc.map(([l, h]) => <li key={l}><Link href={h} className="transition hover:text-brand-bright">{l}</Link></li>)}</ul></div>
        <div><h3 className="mb-4 font-bold text-white">Contact Information</h3>
          <ul className="space-y-3 text-sm">
            <li><a href={SITE.phoneHref} className="flex items-center gap-2 hover:text-brand-bright"><Phone size={16} className="text-brand-bright" aria-hidden="true" />{SITE.phone}</a></li>
            <li><a href={`mailto:${SITE.email}`} className="flex items-start gap-2 break-all hover:text-brand-bright"><Mail size={16} className="mt-0.5 shrink-0 text-brand-bright" aria-hidden="true" />{SITE.email}</a></li>
          </ul></div>
      </div>
      <div className="border-t border-white/10 py-6"><div className="container-x flex flex-col items-center justify-between gap-3 text-sm sm:flex-row">
        <p>Copyright © 2026 COLD MAKE. All Rights Reserved.</p>
        <div className="flex gap-5"><Link href="/privacy-policy" className="hover:text-brand-bright">Privacy Policy</Link><Link href="/terms-and-conditions" className="hover:text-brand-bright">Terms &amp; Conditions</Link></div>
      </div></div>
    </footer>
  );
}
