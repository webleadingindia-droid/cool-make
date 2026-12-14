import Icon from "./Icon";
import { getSettings } from "@/lib/content";

export default async function Highlights() {
  const { highlights } = await getSettings();
  return (
    <section aria-label="Business highlights" className="bg-gradient-to-r from-[#0a6f65] via-brand to-[#14b8a6] py-12 text-white">
      <div className="container-x grid grid-cols-2 gap-8 lg:grid-cols-4">
        {highlights.items.map((it, i) => (
          <div key={i} className="flex flex-col items-center gap-3 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-white/20"><Icon name={it.icon} size={26} /></span>
            <span className="text-base font-bold sm:text-lg">{it.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
