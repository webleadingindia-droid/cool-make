"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Copy, Trash2, Upload } from "lucide-react";
import { MEDIA_BUCKET } from "@/lib/supabase-env";
import { sb, uploadImage } from "./api";
import { btnPrimary } from "./Field";

type FileItem = { name: string; url: string; size: number };

export default function MediaManager() {
  const [files, setFiles] = useState<FileItem[] | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [copied, setCopied] = useState("");
  const ref = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    const { data, error } = await sb().storage.from(MEDIA_BUCKET).list("uploads", { limit: 500, sortBy: { column: "created_at", order: "desc" } });
    if (error) { setMsg({ ok: false, text: error.message }); setFiles([]); return; }
    setFiles((data ?? []).filter((f) => f.name && f.id).map((f) => ({
      name: f.name,
      url: sb().storage.from(MEDIA_BUCKET).getPublicUrl(`uploads/${f.name}`).data.publicUrl,
      size: Number((f.metadata as { size?: number } | null)?.size ?? 0),
    })));
  }, []);
  useEffect(() => { load(); }, [load]);

  const upload = async (list: FileList | null) => {
    if (!list?.length) return;
    setMsg({ ok: true, text: "Uploading..." });
    const errs: string[] = [];
    for (const f of Array.from(list)) { try { await uploadImage(f); } catch (e) { errs.push(`${f.name}: ${e instanceof Error ? e.message : "fail"}`); } }
    if (ref.current) ref.current.value = "";
    setMsg(errs.length ? { ok: false, text: errs.join("; ") } : { ok: true, text: "Upload ho gaya." });
    load();
  };
  const remove = async (f: FileItem) => {
    if (!confirm("Yeh image delete karni hai? Agar kisi page par use ho rahi hai to wahan toot jayegi.")) return;
    const { error } = await sb().storage.from(MEDIA_BUCKET).remove([`uploads/${f.name}`]);
    if (error) setMsg({ ok: false, text: error.message });
    load();
  };
  const copy = async (url: string) => {
    try { await navigator.clipboard.writeText(url); setCopied(url); setTimeout(() => setCopied(""), 1500); } catch { prompt("Copy this URL:", url); }
  };

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Media library</h1>
          <p className="mt-1 text-sm text-slate-600">Upload ki hui saari images. URL copy karke kahin bhi image field me paste kar sakte ho (ya seedha us field se upload karo).</p>
        </div>
        <button className={btnPrimary} onClick={() => ref.current?.click()}><Upload size={16} />Upload images</button>
        <input ref={ref} type="file" accept="image/*" multiple className="hidden" onChange={(e) => upload(e.target.files)} />
      </div>
      {msg && <p role="status" className={`mt-4 rounded-lg px-4 py-3 text-sm ${msg.ok ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-700"}`}>{msg.text}</p>}
      {files === null && <p className="mt-6 text-sm text-slate-500">Loading...</p>}
      {files?.length === 0 && <p className="mt-6 rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">Abhi koi image upload nahi hui.</p>}
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {files?.map((f) => (
          <figure key={f.name} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f.url} alt="" className="aspect-[4/3] w-full object-cover" loading="lazy" />
            <figcaption className="flex items-center justify-between gap-1 p-2">
              <span className="min-w-0 truncate text-xs text-slate-500" title={f.name}>{f.name.replace(/^\d+-/, "")}</span>
              <span className="flex shrink-0">
                <button aria-label="Copy URL" className="rounded p-1.5 text-brand hover:bg-brand-light" onClick={() => copy(f.url)}>{copied === f.url ? <Check size={15} /> : <Copy size={15} />}</button>
                <button aria-label="Delete" className="rounded p-1.5 text-red-500 hover:bg-red-50" onClick={() => remove(f)}><Trash2 size={15} /></button>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
