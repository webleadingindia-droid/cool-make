"use client";
import { useEffect, useState, type FormEvent } from "react";
import { Phone, Mail, MessageCircle, Send, MapPin } from "lucide-react";
import { phoneHref, whatsappLink } from "@/lib/site";
import type { Settings } from "@/lib/types";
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
const compose = (v: Values) => `Name: ${v.name}\nPhone: ${v.phone}\nEmail: ${v.email}\nCompany: ${v.company || "-"}\nService: ${v.service}\n\nRequirements:\n${v.message}`;

type Props = {
  general: Settings["general"];
  content: Settings["page_contact"];
  services: { slug: string; title: string }[];
};

export default function ContactSection({ general, content, services }: Props) {
  const [v, setV] = useState<Values>(empty);
  const [hp, setHp] = useState(""); // honeypot: real users never fill this
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("service");
    const s = services.find((x) => x.slug === slug);
    if (s) setV((p) => ({ ...p, service: s.title }));
  }, [services]);

  const set = (k: keyof Values) => (e: { target: { value: string } }) => setV((p) => ({ ...p, [k]: e.target.value }));

  const save = async (source: string) => {
    const res = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...v, website: hp, source }),
    });
    if (!res.ok) throw new Error(((await res.json().catch(() => ({}))) as { error?: string }).error || "Could not send enquiry.");
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const er = validate(v);
    setErrors(er);
    if (Object.keys(er).length) { setNote(null); return; }
    setBusy(true);
    try {
      await save("website-form");
      setNote({ ok: true, text: content.successMessage });
      setV(empty);
    } catch (err) {
      // Backend unavailable: fall back to the visitor's email app so the enquiry is never lost.
      window.location.href = `mailto:${general.email}?subject=${encodeURIComponent(`Enquiry: ${v.service} - ${v.name}`)}&body=${encodeURIComponent(compose(v))}`;
      setNote({ ok: false, text: `${err instanceof Error ? err.message : "Could not send."} Opening your email app instead. You can also email us at ${general.email}.` });
    } finally {
      setBusy(false);
    }
  };

  const whatsapp = () => {
    const er = validate(v);
    setErrors(er);
    if (Object.keys(er).length) { setNote(null); return; }
    save("website-whatsapp").catch(() => {}); // best effort, WhatsApp opens regardless
    window.open(whatsappLink(general, `Hello ${general.name},\n\n${compose(v)}`), "_blank", "noopener,noreferrer");
    setNote({ ok: true, text: "WhatsApp should open in a new tab with your enquiry ready to send." });
  };

  const Err = ({ k }: { k: keyof Values }) => (errors[k] ? <p id={`err-${k}`} className="mt-1 text-sm text-red-600">{errors[k]}</p> : null);
  const a = (k: keyof Values) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `err-${k}` : undefined });

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="container-x grid gap-8 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <div className="h-full rounded-3xl bg-navy p-8 text-white sm:p-10">
            <h2 className="text-2xl font-extrabold">{content.infoTitle}</h2>
            <p className="mt-1 text-sm font-bold uppercase tracking-[0.15em] text-brand-bright">{general.name}</p>
            <ul className="mt-8 space-y-5">
              <li className="flex items-start gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10 text-brand-bright"><Phone size={20} aria-hidden="true" /></span><span><span className="block text-xs uppercase tracking-widest text-white/50">Phone</span><a href={phoneHref(general.phone)} className="font-semibold hover:text-brand-bright">{general.phone}</a></span></li>
              <li className="flex items-start gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10 text-brand-bright"><Mail size={20} aria-hidden="true" /></span><span className="min-w-0"><span className="block text-xs uppercase tracking-widest text-white/50">Email</span><a href={`mailto:${general.email}`} className="break-all font-semibold hover:text-brand-bright">{general.email}</a></span></li>
              <li className="flex items-start gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10 text-brand-bright"><MapPin size={20} aria-hidden="true" /></span><span><span className="block text-xs uppercase tracking-widest text-white/50">Address</span><span className="font-semibold">{general.address}</span></span></li>
            </ul>
            <div className="mt-9 grid gap-3">
              <a href={phoneHref(general.phone)} className="btn-primary"><Phone size={16} aria-hidden="true" />Call Us</a>
              <a href={`mailto:${general.email}`} className="btn-ghost"><Mail size={16} aria-hidden="true" />Email Us</a>
              <a href={whatsappLink(general)} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-white hover:brightness-95"><MessageCircle size={16} aria-hidden="true" />WhatsApp Us</a>
            </div>
          </div>
        </Reveal>
        <Reveal className="lg:col-span-3" delay={100}>
          <form noValidate onSubmit={submit} className="rounded-3xl border border-slate-200 bg-surface p-6 sm:p-10">
            <h2 className="text-2xl font-extrabold">{content.formTitle}</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div><label htmlFor="name" className="mb-1.5 block text-sm font-semibold">Full Name *</label><input id="name" autoComplete="name" className={field} value={v.name} onChange={set("name")} {...a("name")} /><Err k="name" /></div>
              <div><label htmlFor="phone" className="mb-1.5 block text-sm font-semibold">Phone Number *</label><input id="phone" type="tel" autoComplete="tel" className={field} value={v.phone} onChange={set("phone")} {...a("phone")} /><Err k="phone" /></div>
              <div><label htmlFor="email" className="mb-1.5 block text-sm font-semibold">Email Address *</label><input id="email" type="email" autoComplete="email" className={field} value={v.email} onChange={set("email")} {...a("email")} /><Err k="email" /></div>
              <div><label htmlFor="company" className="mb-1.5 block text-sm font-semibold">Company Name</label><input id="company" autoComplete="organization" className={field} value={v.company} onChange={set("company")} /></div>
              <div className="sm:col-span-2"><label htmlFor="service" className="mb-1.5 block text-sm font-semibold">Service Required *</label>
                <select id="service" className={field} value={v.service} onChange={set("service")} {...a("service")}>
                  <option value="">Select a service</option>
                  {services.map((s) => <option key={s.slug} value={s.title}>{s.title}</option>)}
                  <option value="Other / Not sure">Other / Not sure</option>
                </select><Err k="service" /></div>
              <div className="sm:col-span-2"><label htmlFor="message" className="mb-1.5 block text-sm font-semibold">Project Requirements *</label><textarea id="message" rows={5} className={field} value={v.message} onChange={set("message")} {...a("message")} /><Err k="message" /></div>
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden"><label>Website<input tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} /></label></div>
            </div>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button type="submit" disabled={busy} className="btn-primary flex-1 disabled:opacity-60"><Send size={16} aria-hidden="true" />{busy ? "Sending..." : "Send Enquiry"}</button>
              <button type="button" onClick={whatsapp} className="btn flex-1 border border-[#25D366] text-[#128C4A] hover:bg-[#25D366] hover:text-white"><MessageCircle size={16} aria-hidden="true" />Enquire on WhatsApp</button>
            </div>
            <p className="mt-4 text-xs text-muted">{content.formNote}</p>
            {note && <p role="status" className={`mt-3 rounded-xl p-3 text-sm ${note.ok ? "bg-brand-light text-navy" : "bg-amber-50 text-amber-900"}`}>{note.text}</p>}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
