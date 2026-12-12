import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { SITE } from "@/data/site";

export const metadata: Metadata = { title: "Privacy Policy | Cold Make", alternates: { canonical: "/privacy-policy" } };

export default function PrivacyPolicy() {
  return (
    <PageShell>
        <section className="bg-navy pb-14 pt-32 text-white"><div className="container-x"><h1 className="text-4xl font-extrabold">Privacy Policy</h1></div></section>
        <section className="container-x max-w-3xl space-y-5 py-14 leading-relaxed text-ink/80">
          <p>This website is a static informational site for COLD MAKE. It does not run a backend, database or user accounts.</p>
          <h2 className="text-xl font-bold text-ink">Enquiries</h2>
          <p>The enquiry form does not send data to our servers. It opens your email application or WhatsApp with your enquiry pre-filled; the information you choose to send reaches us only when you send that message yourself.</p>
          <h2 className="text-xl font-bold text-ink">How we use enquiry details</h2>
          <p>Details you send us (such as name, phone, email, company and requirements) are used only to respond to your enquiry and discuss your cooling and refrigeration requirements.</p>
          <h2 className="text-xl font-bold text-ink">Contact</h2>
          <p>Questions about this policy: <a className="text-brand underline" href={`mailto:${SITE.email}`}>{SITE.email}</a> or <a className="text-brand underline" href={SITE.phoneHref}>{SITE.phone}</a>.</p>
          <p className="text-sm text-muted">This is a general template. Please have it reviewed and updated to suit your business and applicable laws.</p>
        </section>
      </PageShell>
  );
}
