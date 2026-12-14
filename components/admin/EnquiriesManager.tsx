"use client";
import { useCallback, useEffect, useState } from "react";
import { Download, Mail, MessageCircle, Phone, Trash2 } from "lucide-react";
import { sb } from "./api";
import { btnDanger, btnGhost, inputCls, type Obj } from "./Field";

const STATUSES = ["new", "contacted", "closed"] as const;
const badge: Record<string, string> = { new: "bg-red-100 text-red-700", contacted: "bg-amber-100 text-amber-800", closed: "bg-emerald-100 text-emerald-800" };

export default function EnquiriesManager() {
  const [rows, setRows] = useState<Obj[] | null>(null);
  const [filter, setFilter] = useState<string>("all");
  const [err, setErr] = useState("");

  const load = useCallback(async () => {
    const { data, error } = await sb().from("enquiries").select("*").order("created_at", { ascending: false }).limit(500);
    if (error) setErr(error.message);
    setRows((data as Obj[]) ?? []);
  }, []);
  useEffect(() => { load(); }, [load]);

  const patch = async (id: string, values: Obj) => {
    setRows((rs) => rs?.map((r) => (r.id === id ? { ...r, ...values } : r)) ?? rs);
    const { error } = await sb().from("enquiries").update(values).eq("id", id);
    if (error) { setErr(error.message); load(); }
  };
  const remove = async (id: string) => {
    if (!confirm("Yeh enquiry delete karni hai?")) return;
    const { error } = await sb().from("enquiries").delete().eq("id", id);
    if (error) setErr(error.message);
    load();
  };
  const exportCsv = () => {
    const cols = ["created_at", "name", "phone", "email", "company", "service", "message", "status", "admin_note", "source"];
    const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const csv = [cols.join(","), ...(rows ?? []).map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" }));
    a.download = `enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const shown = (rows ?? []).filter((r) => filter === "all" || r.status === filter);
  const count = (s: string) => (rows ?? []).filter((r) => r.status === s).length;

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Enquiries</h1>
          <p className="mt-1 text-sm text-slate-600">Website ke contact form se aaye saare enquiries.</p>
        </div>
        <button className={btnGhost} onClick={exportCsv} disabled={!rows?.length}><Download size={16} />Export CSV</button>
      </div>
      {err && <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{err}</p>}

      <div className="mt-5 flex flex-wrap gap-2">
        {["all", ...STATUSES].map((s) => (
          <button key={s} onClick={() => setFilter(s)} className={`rounded-full px-4 py-1.5 text-sm font-semibold capitalize ${filter === s ? "bg-brand text-white" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"}`}>
            {s} {s === "all" ? `(${rows?.length ?? 0})` : `(${count(s)})`}
          </button>
        ))}
      </div>

      <div className="mt-5 space-y-3">
        {rows === null && <p className="text-sm text-slate-500">Loading...</p>}
        {rows && shown.length === 0 && <p className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">Koi enquiry nahi mili.</p>}
        {shown.map((r) => (
          <article key={r.id} className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h2 className="font-bold text-slate-900">{r.name}{r.company && <span className="font-normal text-slate-500"> · {r.company}</span>}</h2>
                <p className="text-xs text-slate-500">{new Date(r.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })} · {r.source}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold capitalize ${badge[r.status]}`}>{r.status}</span>
                <select aria-label="Status" className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-sm" value={r.status} onChange={(e) => patch(r.id, { status: e.target.value })}>
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
            {r.service && <p className="mt-3 inline-block rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-navy">{r.service}</p>}
            <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-slate-800">{r.message}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-sm">
              <a className={btnGhost} href={`tel:${String(r.phone).replace(/[^\d+]/g, "")}`}><Phone size={14} />{r.phone}</a>
              <a className={btnGhost} href={`mailto:${r.email}?subject=${encodeURIComponent("Re: your enquiry - " + (r.service || "COLD MAKE"))}`}><Mail size={14} />{r.email}</a>
              <a className={btnGhost} target="_blank" rel="noopener noreferrer" href={`https://wa.me/${String(r.phone).replace(/\D/g, "").replace(/^(\d{10})$/, "91$1")}`}><MessageCircle size={14} />WhatsApp</a>
              <button className={btnDanger} onClick={() => remove(r.id)}><Trash2 size={14} />Delete</button>
            </div>
            <textarea className={`${inputCls} mt-3`} rows={2} placeholder="Internal note (sirf aapko dikhega)..." defaultValue={r.admin_note} onBlur={(e) => e.target.value !== r.admin_note && patch(r.id, { admin_note: e.target.value })} />
          </article>
        ))}
      </div>
    </div>
  );
}
