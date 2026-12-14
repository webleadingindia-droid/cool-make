import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import ProjectsGrid from "@/components/ProjectsGrid";
import CTA from "@/components/CTA";
import { getSettings, getProjects } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { page_projects: p } = await getSettings();
  return { title: p.metaTitle, description: p.metaDescription, alternates: { canonical: "/projects" } };
}

export default async function ProjectsPage() {
  const [{ page_projects: p }, projects] = await Promise.all([getSettings(), getProjects()]);
  return (
    <PageShell>
      <PageHero eyebrow={p.eyebrow} title={p.title} text={p.text} crumbs={[{ label: "Projects" }]} />
      <section className="bg-surface py-16 lg:py-24"><div className="container-x"><ProjectsGrid projects={projects} /></div></section>
      <CTA />
    </PageShell>
  );
}
