import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import ProjectsGrid from "@/components/ProjectsGrid";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Projects | Cold Storage, Industrial & HVAC Work – COLD MAKE",
  description: "Project categories handled by COLD MAKE: cold storage facilities, industrial refrigeration, commercial cooling, HVAC installations, warehouse cooling and refrigeration systems.",
  alternates: { canonical: "/projects" },
};
export default function ProjectsPage() {
  return (
    <PageShell>
      <PageHero eyebrow="Projects" title="Our Featured Projects" text="Project categories we work in. Detailed case studies can be added as your portfolio grows." crumbs={[{ label: "Projects" }]} />
      <section className="bg-surface py-16 lg:py-24"><div className="container-x"><ProjectsGrid /></div></section>
      <CTA />
    </PageShell>
  );
}
