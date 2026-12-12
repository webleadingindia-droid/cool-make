import { Quote, User } from "lucide-react";
import Reveal from "./Reveal";

/**
 * SAMPLE CONTENT ONLY — these are NOT real customer reviews.
 * Replace `name`, `role`, `text` (and set `sample: false`) with genuine feedback.
 * To add a photo, add `photo: "/images/your-photo.jpg"` and render it in place of the icon.
 */
const testimonials = [
  { name: "Customer Name", role: "Company / Designation", text: "Your client's genuine feedback about COLD MAKE's installation, maintenance or support will appear here.", sample: true },
  { name: "Customer Name", role: "Company / Designation", text: "Add a short, real testimonial describing the project and the experience of working with your team.", sample: true },
  { name: "Customer Name", role: "Company / Designation", text: "Real customer reviews build trust with new enquiries. Replace this sample card when you have one.", sample: true },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-white py-20 lg:py-28">
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Testimonials</span>
          <h2 className="h2">What Our Clients Say</h2>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 80}>
              <figure className="relative h-full rounded-3xl border border-slate-200 bg-surface p-8 transition hover:shadow-card">
                <Quote className="text-brand/30" size={40} aria-hidden="true" />
                {t.sample && <span className="absolute right-6 top-6 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">Sample content</span>}
                <blockquote className="mt-4 leading-relaxed text-ink/80">{t.text}</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-brand-light text-brand"><User size={22} aria-hidden="true" /></span>
                  <span><span className="block font-bold">{t.name}</span><span className="text-sm text-muted">{t.role}</span></span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
