"use client";
import { useEffect, useState, type FormEvent } from "react";
import { Phone, Mail, MessageCircle, Send } from "lucide-react";
import { SITE, whatsappLink } from "@/data/site";
import { services } from "@/data/services";
import Reveal from "./Reveal";

type Values = { name: string; phone: string; email: string; company: string; service: string; message: string };
const empty: Values = { name: "", phone: "", email: "", company: "", service: "", message: "" };
const field = "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20";

function validate(v: Values) {
  const e: Partial<Record<keyof Values, string>> = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!/^\+?[0-9\s-]{8,15}$/.test(v.phone.trim())) e.phone = "Enter a valid phone number.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Enter a valid email address.";
  if (!v.service) e.service = "Please select a service.";
  if (v.message.trim().length < 10) e.message = "Please describe your requirements (min. 10 characters).";
  return e;
}
const compose = (v: Values) =>
  `Name: ${v.name}\nPhone: ${v.phone}\nEmail: ${v.email}\nCompany: ${v.company || "-"}\nService: ${v.service}\n\nRequirements:\n${v.message}`;

export default function Contact() {
  const [v, setV] = useState<Values>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [note, setNote] = useState("");

  useEffect(() => {
    const h = (e: Event) => setV((p) => ({ ...p, service: (e as CustomEvent<string>).detail }));
    window.addEventListener("select-service", h);
    return () => window.removeEventListener("select-service", h);
  }, []);

  const set = (k: keyof Values) => (e: { target: { value: string } }) => setV((p) => ({ ...p, [k]: e.target.value }));

  const submit = (kind: "mail" | "wa") => (e: FormEvent) => {
    e.preventDefault();
    const er = validate(v);
    setErrors(er);
    if (Object.keys(er).length) { setNote(""); return; }
    if (kind === "mail") {
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`Enquiry: ${v.service} - ${v.name}`)}&body=${encodeURIComponent(compose(v))}`;
      setNote("Your email app should open with the enquiry ready to send. If it doesn't, email us directly at " + SITE.email + ".");
    } else {
      window.open(whatsappLink(`Hello COLD MAKE,\n\n${compose(v)}`), "_blank", "noopener,noreferrer");
      setNote("WhatsApp should open in a new tab with your enquiry ready to send.");
    }
  };

  const Err = ({ k }: { k: keyof Values }) => (errors[k] ? <p id={`err-${k}`} className="mt-1 text-sm text-red-600">{errors[k]}</p> : null);
  const a = (k: keyof Values) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `err-${k}` : undefined });

  return (
    <section id="contact" className="bg-white py-20 lg:py-28">
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Contact</span>
          <h2 className="h2">Let&apos;s Discuss Your Project</h2>
        </Reveal>
        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="h-full rounded-3xl bg-navy p-8 text-white sm:p-10">
              <h3 className="text-2xl font-extrabold">Get In Touch</h3>
              <p className="mt-1 text-sm font-bold tracking-[0.15em] text-brand">COLD MAKE</p>
              <ul className="mt-8 space-y-5">
                <li className="flex items-start gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10 text-brand"><Phone size={20} aria-hidden="true" /></span><span><span className="block text-xs uppercase tracking-widest text-white/50">Phone</span><a href={SITE.phoneHref} className="font-semibold hover:text-brand">{SITE.phone}</a></span></li>
                <li className="flex items-start gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10 text-brand"><Mail size={20} aria-hidden="true" /></span><span className="min-w-0"><span className="block text-xs uppercase tracking-widest text-white/50">Email</span><a href={`mailto:${SITE.email}`} className="break-all font-semibold hover:text-brand">{SITE.email}</a></span></li>
              </ul>
              <div className="mt-9 grid gap-3">
                <a href={SITE.phoneHref} className="btn-primary"><Phone size={16} aria-hidden="true" />Call Us</a>
                <a href={`mailto:${SITE.email}`} className="btn-ghost"><Mail size={16} aria-hidden="true" />Email Us</a>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-white hover:brightness-95"><MessageCircle size={16} aria-hidden="true" />WhatsApp Us</a>
              </div>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-3" delay={100}>
            <form noValidate onSubmit={submit("mail")} className="rounded-3xl border border-slate-200 bg-surface p-6 sm:p-10">
              <h3 className="text-2xl font-extrabold">Send An Enquiry</h3>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div><label htmlFor="name" className="mb-1.5 block text-sm font-semibold">Full Name *</label><input id="name" autoComplete="name" className={field} value={v.name} onChange={set("name")} {...a("name")} /><Err k="name" /></div>
                <div><label htmlFor="phone" className="mb-1.5 block text-sm font-semibold">Phone Number *</label><input id="phone" type="tel" autoComplete="tel" className={field} value={v.phone} onChange={set("phone")} {...a("phone")} /><Err k="phone" /></div>
                <div><label htmlFor="email" className="mb-1.5 block text-sm font-semibold">Email Address *</label><input id="email" type="email" autoComplete="email" className={field} value={v.email} onChange={set("email")} {...a("email")} /><Err k="email" /></div>
                <div><label htmlFor="company" className="mb-1.5 block text-sm font-semibold">Company Name</label><input id="company" autoComplete="organization" className={field} value={v.company} onChange={set("company")} /></div>
                <div className="sm:col-span-2"><label htmlFor="service" className="mb-1.5 block text-sm font-semibold">Service Required *</label>
                  <select id="service" className={field} value={v.service} onChange={set("service")} {...a("service")}>
                    <option value="">Select a service</option>
                    {services.map((s) => <option key={s.slug} value={s.title}>{s.title}</option>)}
                  </select><Err k="service" /></div>
                <div className="sm:col-span-2"><label htmlFor="message" className="mb-1.5 block text-sm font-semibold">Project Requirements *</label><textarea id="message" rows={5} className={field} value={v.message} onChange={set("message")} {...a("message")} /><Err k="message" /></div>
              </div>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <button type="submit" className="btn-primary flex-1"><Send size={16} aria-hidden="true" />Send Enquiry</button>
                <button type="button" onClick={submit("wa")} className="btn flex-1 border border-[#25D366] text-[#128C4A] hover:bg-[#25D366] hover:text-white"><MessageCircle size={16} aria-hidden="true" />Enquire on WhatsApp</button>
              </div>
              <p className="mt-4 text-xs text-muted">This form opens your email app (or WhatsApp) with your enquiry pre-filled. Nothing is sent until you send it from there.</p>
              {note && <p role="status" className="mt-3 rounded-xl bg-brand-light p-3 text-sm text-navy">{note}</p>}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
