import Link from "next/link";
import { Phone } from "lucide-react";
import { SITE } from "@/data/site";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white lg:py-24">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-brand/30 blur-3xl" />
      <div className="container-x relative text-center">
        <h2 className="mx-auto max-w-3xl text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">Ready to Build Your Perfect Cooling Solution?</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-white/70">Let&apos;s discuss your refrigeration and cooling requirements. Get in touch with our team today.</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/contact" className="btn-primary">Get a Free Consultation</Link>
          <a href={SITE.phoneHref} className="btn-ghost"><Phone size={16} aria-hidden="true" />Call Now</a>
        </div>
      </div>
    </section>
  );
}
