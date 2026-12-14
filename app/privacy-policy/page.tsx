import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { RichText } from "@/components/Rich";
import { getSettings } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { privacy: p } = await getSettings();
  return { title: p.metaTitle, alternates: { canonical: "/privacy-policy" } };
}

export default async function PrivacyPolicy() {
  const { privacy: p, general } = await getSettings();
  return (
    <PageShell>
      <section className="bg-navy pb-14 pt-32 text-white"><div className="container-x"><h1 className="text-4xl font-extrabold">{p.title}</h1></div></section>
      <section className="container-x max-w-3xl space-y-5 py-14 leading-relaxed text-ink/80">
        {p.sections.map((s, i) => (
          <div key={i} className="space-y-3">
            {s.h && <h2 className="text-xl font-bold text-ink">{s.h}</h2>}
            <p><RichText text={s.p} vars={{ email: general.email, phone: general.phone }} /></p>
          </div>
        ))}
        {p.note && <p className="text-sm text-muted">{p.note}</p>}
      </section>
    </PageShell>
  );
}
