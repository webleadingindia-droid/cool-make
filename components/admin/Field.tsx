"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2, Upload } from "lucide-react";
import Icon, { ICON_NAMES } from "@/components/Icon";
import { sb, uploadImage } from "./api";
import type { FieldDef } from "./config";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Obj = Record<string, any>;

export const inputCls = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20";
export const btnCls = "inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50";
export const btnPrimary = `${btnCls} bg-brand text-white hover:bg-[#0a6f65]`;
export const btnGhost = `${btnCls} border border-slate-300 bg-white text-slate-700 hover:bg-slate-50`;
export const btnDanger = `${btnCls} border border-red-200 bg-white text-red-600 hover:bg-red-50`;

const blank = (fields: FieldDef[]): Obj =>
  Object.fromEntries(fields.map((f) => [f.key, f.type === "bool" ? false : f.type === "number" ? 0 : ["lines", "paragraphs", "slugs", "list"].includes(f.type) ? [] : ""]));

/** Trims text, drops empty lines/items. Run before saving. */
export function cleanValue(def: FieldDef, v: unknown): unknown {
  switch (def.type) {
    case "lines":
    case "paragraphs":
      return (Array.isArray(v) ? v : []).map((x) => String(x).trim()).filter(Boolean);
    case "slugs":
      return Array.isArray(v) ? v : [];
    case "list":
      return (Array.isArray(v) ? v : []).map((it) => cleanForm(def.fields, it as Obj));
    case "number":
      return Number(v) || 0;
    case "bool":
      return Boolean(v);
    default:
      return typeof v === "string" ? v.trim() : v ?? "";
  }
}
export function cleanForm(fields: FieldDef[], obj: Obj): Obj {
  return Object.fromEntries(fields.map((f) => [f.key, cleanValue(f, obj[f.key])]));
}

function Label({ def }: { def: FieldDef }) {
  return (
    <span className="mb-1 block text-sm font-semibold text-slate-700">
      {def.label}
      {def.help && <span className="ml-2 text-xs font-normal text-slate-500">{def.help}</span>}
    </span>
  );
}

function ImageField({ def, value, onChange }: { def: FieldDef; value: string; onChange: (v: string) => void }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  const pick = async (file?: File) => {
    if (!file) return;
    setBusy(true); setErr("");
    try { onChange(await uploadImage(file)); } catch (e) { setErr(e instanceof Error ? e.message : "Upload fail ho gaya."); }
    setBusy(false);
    if (ref.current) ref.current.value = "";
  };
  return (
    <div>
      <Label def={def} />
      <div className="flex gap-3">
        <div className="grid h-20 w-28 shrink-0 place-items-center overflow-hidden rounded-lg border border-slate-200 bg-slate-100 text-xs text-slate-400">
          {value ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={value} alt="" className="h-full w-full object-cover" /> : "No image"}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <input className={inputCls} value={value || ""} onChange={(e) => onChange(e.target.value)} placeholder="Image URL ya /images/file.jpg" />
          <div className="flex items-center gap-2">
            <button type="button" className={btnGhost} disabled={busy} onClick={() => ref.current?.click()}><Upload size={14} />{busy ? "Uploading..." : "Upload image"}</button>
            {value && <button type="button" className="text-xs text-slate-500 underline" onClick={() => onChange("")}>Hatao</button>}
            <input ref={ref} type="file" accept="image/*" className="hidden" onChange={(e) => pick(e.target.files?.[0])} />
          </div>
          {err && <p className="text-xs text-red-600">{err}</p>}
        </div>
      </div>
    </div>
  );
}

function SlugsField({ def, value, onChange }: { def: FieldDef; value: string[]; onChange: (v: string[]) => void }) {
  const [opts, setOpts] = useState<{ slug: string; title: string }[]>([]);
  useEffect(() => {
    sb().from("services").select("slug,title").order("sort_order").then(({ data }) => setOpts((data as { slug: string; title: string }[]) ?? []));
  }, []);
  const sel = Array.isArray(value) ? value : [];
  const toggle = (s: string) => onChange(sel.includes(s) ? sel.filter((x) => x !== s) : [...sel, s]);
  return (
    <div>
      <Label def={def} />
      <div className="grid gap-1.5 rounded-lg border border-slate-200 bg-white p-3 sm:grid-cols-2">
        {opts.map((o) => (
          <label key={o.slug} className="flex items-center gap-2 text-sm text-slate-700">
            <input type="checkbox" checked={sel.includes(o.slug)} onChange={() => toggle(o.slug)} className="h-4 w-4 accent-[#0D8A7D]" />{o.title}
          </label>
        ))}
        {opts.length === 0 && <p className="text-sm text-slate-500">Pehle Services add karo.</p>}
      </div>
    </div>
  );
}

export function Field({ def, value, onChange }: { def: FieldDef; value: unknown; onChange: (v: unknown) => void }) {
  switch (def.type) {
    case "text":
    case "url":
      return <label className="block"><Label def={def} /><input className={inputCls} value={(value as string) ?? ""} placeholder={def.placeholder} onChange={(e) => onChange(e.target.value)} /></label>;
    case "number":
      return <label className="block"><Label def={def} /><input type="number" className={inputCls} value={(value as number) ?? 0} onChange={(e) => onChange(e.target.value)} /></label>;
    case "textarea":
      return <label className="block"><Label def={def} /><textarea rows={def.rows ?? 3} className={inputCls} value={(value as string) ?? ""} placeholder={def.placeholder} onChange={(e) => onChange(e.target.value)} /></label>;
    case "bool":
      return (
        <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <input type="checkbox" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 accent-[#0D8A7D]" />{def.label}
        </label>
      );
    case "select":
      return (
        <label className="block"><Label def={def} />
          <select className={inputCls} value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)}>
            {def.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </label>
      );
    case "icon":
      return (
        <label className="block"><Label def={def} />
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand-light text-brand"><Icon name={(value as string) || ""} size={20} /></span>
            <select className={inputCls} value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)}>
              {!ICON_NAMES.includes((value as string) ?? "") && <option value={(value as string) ?? ""}>{(value as string) || "Select icon"}</option>}
              {ICON_NAMES.map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
        </label>
      );
    case "image":
      return <ImageField def={def} value={(value as string) ?? ""} onChange={onChange} />;
    case "lines":
      return <label className="block"><Label def={def} /><textarea rows={5} className={inputCls} value={(Array.isArray(value) ? (value as string[]) : []).join("\n")} onChange={(e) => onChange(e.target.value.split("\n"))} /></label>;
    case "paragraphs":
      return <label className="block"><Label def={def} /><textarea rows={8} className={inputCls} value={(Array.isArray(value) ? (value as string[]) : []).join("\n\n")} onChange={(e) => onChange(e.target.value.split("\n\n"))} /></label>;
    case "slugs":
      return <SlugsField def={def} value={value as string[]} onChange={onChange} />;
    case "list": {
      const items: Obj[] = Array.isArray(value) ? (value as Obj[]) : [];
      const set = (i: number, k: string, v: unknown) => onChange(items.map((it, idx) => (idx === i ? { ...it, [k]: v } : it)));
      const move = (i: number, d: number) => {
        const j = i + d;
        if (j < 0 || j >= items.length) return;
        const next = [...items];
        [next[i], next[j]] = [next[j], next[i]];
        onChange(next);
      };
      return (
        <div>
          <Label def={def} />
          <div className="space-y-3">
            {items.map((it, i) => (
              <div key={i} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wide text-slate-500">{def.itemLabel ?? "Item"} {i + 1}</span>
                  <span className="flex gap-1">
                    <button type="button" aria-label="Move up" className="rounded p-1 text-slate-500 hover:bg-white" onClick={() => move(i, -1)}><ArrowUp size={14} /></button>
                    <button type="button" aria-label="Move down" className="rounded p-1 text-slate-500 hover:bg-white" onClick={() => move(i, 1)}><ArrowDown size={14} /></button>
                    <button type="button" aria-label="Remove" className="rounded p-1 text-red-500 hover:bg-white" onClick={() => onChange(items.filter((_, idx) => idx !== i))}><Trash2 size={14} /></button>
                  </span>
                </div>
                <div className="grid gap-3">
                  {def.fields.map((f) => <Field key={f.key} def={f} value={it[f.key]} onChange={(v) => set(i, f.key, v)} />)}
                </div>
              </div>
            ))}
            <button type="button" className={btnGhost} onClick={() => onChange([...items, blank(def.fields)])}><Plus size={14} />Add {def.itemLabel ?? "item"}</button>
          </div>
        </div>
      );
    }
  }
}
