import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import IndustryCard from "@/components/IndustryCard";
import CTA from "@/components/CTA";
import { industries } from "@/data/industries";

export const metadata: Metadata = {
  title: "Industrial Refrigeration & Cold Storage by Industry | COLD MAKE",
  description: "COLD MAKE supports food processing, pharmaceutical, dairy, hospitality, restaurants, retail, cold storage, logistics and manufacturing with refrigeration and cooling solutions.",
  alternates: { canonical: "/industries" },
};
export default function IndustriesPage() {
  return (
    <PageShell>
      <PageHero eyebrow="Industries" title="Refrigeration & Cold Storage Solutions by Industry" text="Cooling and refrigeration support across a wide range of business sectors." crumbs={[{ label: "Industries" }]} />
      <section className="bg-white py-16 lg:py-24"><div className="container-x grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{industries.map((i) => <IndustryCard key={i.slug} ind={i} />)}</div></section>
      <section className="bg-surface py-16"><div className="container-x max-w-4xl space-y-4 leading-relaxed text-muted">
        <h2 className="text-2xl font-extrabold text-ink sm:text-3xl">Cooling designed around your industry</h2>
        <p>A dairy, a pharmacy store and a manufacturing plant all need cooling, but not the same cooling. Temperature range, humidity, product load, door openings and running hours change the choice of cold room panels, compressors, evaporators and controls.</p>
        <p>COLD MAKE discusses cold storage, cold room installation, industrial chillers, commercial refrigeration, HVAC and annual maintenance for food processing, pharmaceutical, dairy, hospitality, retail, warehousing, logistics and manufacturing businesses.</p>
        <h2 className="pt-6 text-2xl font-extrabold text-ink">What to share for a quotation</h2>
        <p>Tell us the product you store, quantity in tonnes or litres, required temperature, available space, power supply and site location. With these details, the right system size can be discussed accurately.</p>
      </div></section>
      <CTA />
    </PageShell>
  );
}
