import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { SITE } from "@/data/site";

export const metadata: Metadata = { title: "Terms & Conditions | Cold Make", alternates: { canonical: "/terms-and-conditions" } };

export default function Terms() {
  return (
    <PageShell>
        <section className="bg-navy pb-14 pt-32 text-white"><div className="container-x"><h1 className="text-4xl font-extrabold">Terms &amp; Conditions</h1></div></section>
        <section className="container-x max-w-3xl space-y-5 py-14 leading-relaxed text-ink/80">
          <p>By using this website you agree to these terms. The website provides general information about COLD MAKE&apos;s refrigeration, cold storage and HVAC services.</p>
          <h2 className="text-xl font-bold text-ink">Information</h2>
          <p>Content on this site is for general information and does not constitute a quotation or contract. Services, specifications and availability are confirmed only through a written quotation or agreement.</p>
          <h2 className="text-xl font-bold text-ink">Images</h2>
          <p>Illustrations on this site are representative graphics and may not depict actual projects.</p>
          <h2 className="text-xl font-bold text-ink">Contact</h2>
          <p>For any questions, reach us at <a className="text-brand underline" href={`mailto:${SITE.email}`}>{SITE.email}</a> or <a className="text-brand underline" href={SITE.phoneHref}>{SITE.phone}</a>.</p>
          <p className="text-sm text-muted">This is a general template. Please have it reviewed and updated to suit your business and applicable laws.</p>
        </section>
      </PageShell>
  );
}
