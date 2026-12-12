import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import GalleryGrid from "@/components/GalleryGrid";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Installation & Work Gallery | COLD MAKE",
  description: "Gallery of cold storage, industrial refrigeration, HVAC, cooling equipment, installation and maintenance work by COLD MAKE.",
  alternates: { canonical: "/gallery" },
};
export default function GalleryPage() {
  return (
    <PageShell>
      <PageHero eyebrow="Gallery" title="Installation & Work Gallery" text="Cold storage, industrial refrigeration, HVAC, cooling equipment and maintenance work." crumbs={[{ label: "Gallery" }]} />
      <section className="bg-navy py-16 lg:py-24"><div className="container-x"><GalleryGrid /></div></section>
      <CTA />
    </PageShell>
  );
}
