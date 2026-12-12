import { industries } from "@/data/industries";
import Icon from "./Icon";
import Reveal from "./Reveal";

export default function Industries() {
  return (
    <section id="industries" className="bg-white py-20 lg:py-28">
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Industries</span>
          <h2 className="h2">Industries We Serve</h2>
          <p className="mt-4 text-muted">Cooling and refrigeration support across a wide range of business sectors.</p>
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <Reveal key={ind.name} delay={(i % 3) * 80}>
              <div className="group flex h-full items-start gap-4 rounded-2xl border border-slate-200 bg-surface p-6 transition duration-300 hover:border-brand hover:bg-brand-light">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white text-brand shadow-sm transition group-hover:bg-brand group-hover:text-white"><Icon name={ind.icon} size={26} /></span>
                <div>
                  <h3 className="font-bold">{ind.name}</h3>
                  <p className="mt-1 text-sm text-muted">{ind.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
