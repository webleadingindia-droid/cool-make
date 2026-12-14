"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUp, Eye, EyeOff, ImagePlus, Pencil, Plus, Trash2, X } from "lucide-react";
import { slugify } from "@/lib/site";
import { revalidateSite, sb, uploadImage } from "./api";
import { Field, btnGhost, btnPrimary, cleanForm, type Obj } from "./Field";
import type { ResourceConfig } from "./config";

type Msg = { ok: boolean; text: string } | null;

export default function ResourceManager({ cfg }: { cfg: ResourceConfig }) {
  const [rows, setRows] = useState<Obj[] | null>(null);
  const [form, setForm] = useState<Obj | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<Msg>(null);
  const [formErr, setFormErr] = useState("");
  const bulkRef = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    const { data, error } = await sb().from(cfg.table).select("*").order("sort_order", { ascending: true }).order("created_at", { ascending: true });
    if (error) { setMsg({ ok: false, text: error.message }); setRows([]); return; }
    setRows((data as Obj[]) ?? []);
  }, [cfg.table]);

  useEffect(() => { setRows(null); setForm(null); setMsg(null); load(); }, [load]);

  const nextOrder = () => ((rows ?? []).reduce((m, r) => Math.max(m, Number(r.sort_order) || 0), 0) || 0) + 10;

  const openNew = () => { setForm({ ...cfg.defaults }); setIsNew(true); setFormErr(""); };
  const openEdit = (r: Obj) => { setForm({ ...r }); setIsNew(false); setFormErr(""); };

  const save = async () => {
    if (!form) return;
    const payload = cleanForm(cfg.fields, form);
    if (cfg.slugFrom && !payload.slug) payload.slug = slugify(String(payload[cfg.slugFrom] ?? ""));
    if (cfg.slugFrom) payload.slug = slugify(String(payload.slug));
    for (const k of cfg.required) {
      if (!payload[k] || (typeof payload[k] === "string" && !(payload[k] as string).trim())) {
        const f = cfg.fields.find((x) => x.key === k);
        setFormErr(`"${f?.label ?? k}" zaroori hai.`);
        return;
      }
    }
    if (cfg.slugFrom && !payload.slug) { setFormErr("Slug nahi ban paya. Title/naam me letters likho."); return; }
    setSaving(true); setFormErr("");
    const res = isNew
      ? await sb().from(cfg.table).insert({ ...payload, sort_order: nextOrder() })
      : await sb().from(cfg.table).update(payload).eq("id", form.id);
    setSaving(false);
    if (res.error) {
      setFormErr(res.error.message.includes("duplicate key") ? "Yeh slug pehle se kisi aur item me use ho raha hai. Doosra slug likho." : res.error.message);
      return;
    }
    setForm(null);
    setMsg({ ok: true, text: isNew ? "Naya item add ho gaya." : "Save ho gaya." });
    await load();
    revalidateSite();
  };

  const remove = async (r: Obj) => {
    if (!confirm(`"${r[cfg.titleKey] || "Yeh item"}" delete karna hai? Yeh wapas nahi aayega.`)) return;
    const { error } = await sb().from(cfg.table).delete().eq("id", r.id);
    if (error) { setMsg({ ok: false, text: error.message }); return; }
    setMsg({ ok: true, text: "Delete ho gaya." });
    await load();
    revalidateSite();
  };

  const togglePublish = async (r: Obj) => {
    const { error } = await sb().from(cfg.table).update({ is_published: !r.is_published }).eq("id", r.id);
    if (error) { setMsg({ ok: false, text: error.message }); return; }
    await load();
    revalidateSite();
  };

  const move = async (i: number, d: number) => {
    if (!rows) return;
    const j = i + d;
    if (j < 0 || j >= rows.length) return;
    const next = [...rows];
    [next[i], next[j]] = [next[j], next[i]];
    const changed = next.map((r, idx) => ({ id: r.id as string, order: (idx + 1) * 10, old: r.sort_order })).filter((x) => x.order !== x.old);
    setRows(next.map((r, idx) => ({ ...r, sort_order: (idx + 1) * 10 })));
    const results = await Promise.all(changed.map((c) => sb().from(cfg.table).update({ sort_order: c.order }).eq("id", c.id)));
    const failed = results.find((r) => r.error);
    if (failed?.error) setMsg({ ok: false, text: failed.error.message });
    await load();
    revalidateSite();
  };

  const bulkUpload = async (files: FileList | null) => {
    if (!files?.length || !cfg.bulkImageKey) return;
    setMsg({ ok: true, text: `${files.length} photo upload ho rahi hain...` });
    let order = nextOrder();
    let done = 0;
    const errors: string[] = [];
    for (const f of Array.from(files)) {
      try {
        const url = await uploadImage(f);
        const alt = f.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
        const { error } = await sb().from(cfg.table).insert({ ...cfg.defaults, [cfg.bulkImageKey]: url, alt, sort_order: order });
        if (error) throw error;
        order += 10; done++;
      } catch (e) { errors.push(`${f.name}: ${e instanceof Error ? e.message : "fail"}`); }
    }
    if (bulkRef.current) bulkRef.current.value = "";
    setMsg({ ok: errors.length === 0, text: `${done} photo add hui.${errors.length ? " Errors: " + errors.join("; ") : " Har photo ka description (alt) edit karke SEO behtar karo."}` });
    await load();
    revalidateSite();
  };

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">{cfg.label}</h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">{cfg.description}</p>
        </div>
        <div className="flex gap-2">
          {cfg.bulkImageKey && (
            <>
              <button className={btnGhost} onClick={() => bulkRef.current?.click()}><ImagePlus size={16} />Bulk upload</button>
              <input ref={bulkRef} type="file" accept="image/*" multiple className="hidden" onChange={(e) => bulkUpload(e.target.files)} />
            </>
          )}
          <button className={btnPrimary} onClick={openNew}><Plus size={16} />Add {cfg.singular}</button>
        </div>
      </div>

      {msg && <p role="status" className={`mt-4 rounded-lg px-4 py-3 text-sm ${msg.ok ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-700"}`}>{msg.text}</p>}

      <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {rows === null && <p className="p-6 text-sm text-slate-500">Loading...</p>}
        {rows?.length === 0 && <p className="p-6 text-sm text-slate-500">Abhi koi item nahi hai. "Add {cfg.singular}" dabao.</p>}
        <ul className="divide-y divide-slate-100">
          {rows?.map((r, i) => (
            <li key={r.id} className="flex items-center gap-3 px-3 py-3 sm:px-4">
              {cfg.imageKey && (
                <span className="hidden h-12 w-16 shrink-0 overflow-hidden rounded-md bg-slate-100 sm:block">
                  {r[cfg.imageKey] ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={r[cfg.imageKey]} alt="" className="h-full w-full object-cover" /> : null}
                </span>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-900">{r[cfg.titleKey] || <em className="text-slate-400">(no title)</em>}</p>
                {cfg.subtitleKey && <p className="truncate text-xs text-slate-500">{r[cfg.subtitleKey]}</p>}
              </div>
              {!r.is_published && <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">Hidden</span>}
              <div className="flex shrink-0 items-center gap-0.5">
                <button aria-label="Move up" disabled={i === 0} className="rounded p-1.5 text-slate-500 hover:bg-slate-100 disabled:opacity-30" onClick={() => move(i, -1)}><ArrowUp size={16} /></button>
                <button aria-label="Move down" disabled={i === (rows?.length ?? 0) - 1} className="rounded p-1.5 text-slate-500 hover:bg-slate-100 disabled:opacity-30" onClick={() => move(i, 1)}><ArrowDown size={16} /></button>
                <button aria-label={r.is_published ? "Hide" : "Show"} title={r.is_published ? "Website se chhupao" : "Website par dikhao"} className="rounded p-1.5 text-slate-500 hover:bg-slate-100" onClick={() => togglePublish(r)}>{r.is_published ? <Eye size={16} /> : <EyeOff size={16} />}</button>
                <button aria-label="Edit" className="rounded p-1.5 text-brand hover:bg-brand-light" onClick={() => openEdit(r)}><Pencil size={16} /></button>
                <button aria-label="Delete" className="rounded p-1.5 text-red-500 hover:bg-red-50" onClick={() => remove(r)}><Trash2 size={16} /></button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {form && (
        <div className="fixed inset-0 z-[60] flex justify-end bg-slate-900/50" onClick={() => !saving && setForm(null)}>
          <div className="flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <h2 className="text-lg font-extrabold">{isNew ? `New ${cfg.singular}` : `Edit ${cfg.singular}`}</h2>
              <button aria-label="Close" className="rounded p-1.5 hover:bg-slate-100" onClick={() => setForm(null)}><X size={18} /></button>
            </div>
            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
              {cfg.fields.map((f) => <Field key={f.key} def={f} value={form[f.key]} onChange={(v) => setForm((p) => ({ ...(p as Obj), [f.key]: v }))} />)}
            </div>
            <div className="border-t border-slate-200 bg-slate-50 px-5 py-4">
              {formErr && <p className="mb-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{formErr}</p>}
              <div className="flex justify-end gap-2">
                <button className={btnGhost} disabled={saving} onClick={() => setForm(null)}>Cancel</button>
                <button className={btnPrimary} disabled={saving} onClick={save}>{saving ? "Saving..." : "Save"}</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
