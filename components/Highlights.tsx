import { SlidersHorizontal, Layers, HardHat, Wrench } from "lucide-react";

const items = [
  { icon: SlidersHorizontal, label: "Customized Solutions" },
  { icon: Layers, label: "Multiple Industries" },
  { icon: HardHat, label: "Installation Support" },
  { icon: Wrench, label: "Maintenance Services" },
];
export default function Highlights() {
  return (
    <section aria-label="Business highlights" className="bg-gradient-to-r from-[#0a6f65] via-brand to-[#14b8a6] py-12 text-white">
      <div className="container-x grid grid-cols-2 gap-8 lg:grid-cols-4">
        {items.map((it) => (
          <div key={it.label} className="flex flex-col items-center gap-3 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-white/20"><it.icon size={26} aria-hidden="true" /></span>
            <span className="text-base font-bold sm:text-lg">{it.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
