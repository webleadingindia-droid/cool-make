"use client";
import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
import { DEFAULT_SETTINGS } from "@/lib/defaults";
import type { SettingsKey } from "@/lib/types";
import { revalidateSite, sb } from "./api";
import { Field, btnGhost, btnPrimary, cleanForm, type Obj } from "./Field";
import { SETTINGS_SECTIONS } from "./config";

export default function SettingsEditor({ settingsKey }: { settingsKey: string }) {
  const section = SETTINGS_SECTIONS[settingsKey as SettingsKey];
  const defaults = (DEFAULT_SETTINGS as unknown as Record<string, Obj>)[settingsKey];
  const [form, setForm] = useState<Obj | null>(null);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    if (!section) return;
    setForm(null); setMsg(null);
    sb().from("site_settings").select("value").eq("key", settingsKey).maybeSingle().then(({ data, error }) => {
      if (error) setMsg({ ok: false, text: error.message });
      setForm({ ...defaults, ...((data?.value as Obj) ?? {}) });
    });
  }, [settingsKey, section, defaults]);

  if (!section) return <p className="text-sm text-red-600">Yeh section exist nahi karta.</p>;

  const save = async () => {
    if (!form) return;
    setSaving(true); setMsg(null);
    const value = cleanForm(section.fields, form);
    const { error } = await sb().from("site_settings").upsert({ key: settingsKey, value }, { onConflict: "key" });
    setSaving(false);
    if (error) { setMsg({ ok: false, text: error.message }); return; }
    setMsg({ ok: true, text: "Save ho gaya. Website par change abhi dikhne lagega." });
    revalidateSite();
  };

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-extrabold text-slate-900">{section.label}</h1>
      <p className="mt-1 text-sm text-slate-600">{section.description}</p>

      {!form ? <p className="mt-8 text-sm text-slate-500">Loading...</p> : (
        <div className="mt-6 space-y-5 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          {section.fields.map((f) => <Field key={f.key} def={f} value={form[f.key]} onChange={(v) => setForm((p) => ({ ...(p as Obj), [f.key]: v }))} />)}
        </div>
      )}

      <div className="sticky bottom-0 -mx-4 mt-6 border-t border-slate-200 bg-slate-50/95 px-4 py-4 backdrop-blur sm:mx-0 sm:rounded-xl sm:border">
        {msg && <p role="status" className={`mb-3 rounded-lg px-3 py-2 text-sm ${msg.ok ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-700"}`}>{msg.text}</p>}
        <div className="flex items-center justify-between gap-2">
          <button className={btnGhost} disabled={!form || saving} onClick={() => confirm("Purana default content wapas load karna hai? (Save dabane tak change apply nahi hoga)") && setForm({ ...defaults })}><RotateCcw size={14} />Reset to default</button>
          <button className={btnPrimary} disabled={!form || saving} onClick={save}>{saving ? "Saving..." : "Save changes"}</button>
        </div>
      </div>
    </div>
  );
}
