import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import ContactSection from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact COLD MAKE | Get a Quote for Refrigeration & Cooling",
  description: "Contact COLD MAKE for cold storage, industrial refrigeration, HVAC and cooling solutions. Call +91 95405 41878, email or send an enquiry.",
  alternates: { canonical: "/contact" },
};
export default function ContactPage() {
  return (
    <PageShell>
      <PageHero eyebrow="Contact" title="Let's Discuss Your Project" text="Share your refrigeration and cooling requirements and our team will get back to you." crumbs={[{ label: "Contact" }]} />
      <ContactSection />
    </PageShell>
  );
}
