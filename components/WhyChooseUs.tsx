import { SlidersHorizontal, BadgeCheck, HardHat, Wrench, Leaf, Headset } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const items = [
  { icon: SlidersHorizontal, title: "Customized Cooling Solutions", text: "Systems planned around your space, product and operating requirements." },
  { icon: BadgeCheck, title: "Quality Equipment", text: "We work with dependable refrigeration and cooling equipment suited to your application." },
  { icon: HardHat, title: "Professional Installation", text: "Careful installation and commissioning by technically skilled personnel." },
  { icon: Wrench, title: "Reliable Maintenance", text: "Preventive and corrective servicing to support consistent performance." },
  { icon: Leaf, title: "Energy-Efficient Systems", text: "Solutions selected with energy use and running costs in mind." },
  { icon: Headset, title: "Customer-Focused Support", text: "Clear communication and technical help when you need it." },
];
export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white lg:py-28">
      <div className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-brand/20 blur-3xl" />
      <div className="container-x relative">
        <SectionHeading dark eyebrow="Why COLD MAKE" title="Why Businesses Choose COLD MAKE" />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={(i % 3) * 80}>
              <div className="h-full rounded-2xl border border-white/10 bg-navy-2 p-7 transition duration-300 hover:-translate-y-1 hover:border-brand-bright/60 hover:bg-navy-3">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-bright/15 text-brand-bright"><it.icon size={24} aria-hidden="true" /></span>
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
