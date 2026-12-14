import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Icon from "./Icon";
import { getSettings } from "@/lib/content";

export default async function WhyChooseUs() {
  const { why } = await getSettings();
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white lg:py-28">
      <div className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-brand/20 blur-3xl" />
      <div className="container-x relative">
        <SectionHeading dark eyebrow={why.eyebrow} title={why.title} />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {why.items.map((it, i) => (
            <Reveal key={i} delay={(i % 3) * 80}>
              <div className="h-full rounded-2xl border border-white/10 bg-navy-2 p-7 transition duration-300 hover:-translate-y-1 hover:border-brand-bright/60 hover:bg-navy-3">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-bright/15 text-brand-bright"><Icon name={it.icon} size={24} /></span>
                <h3 className="mt-5 text-lg font-bold">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{it.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
