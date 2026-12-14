"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Inbox } from "lucide-react";
import { sb } from "./api";
import { RESOURCES } from "./config";

export default function Dashboard() {
  const [counts, setCounts] = useState<Record<string, number> | null>(null);
  const [newEnq, setNewEnq] = useState(0);
  const [seeded, setSeeded] = useState<boolean | null>(null);

  useEffect(() => {
    (async () => {
      const entries = await Promise.all(Object.values(RESOURCES).map(async (r) => [r.table, (await sb().from(r.table).select("id", { count: "exact", head: true })).count ?? 0] as const));
      setCounts(Object.fromEntries(entries));
      const e = await sb().from("enquiries").select("id", { count: "exact", head: true }).eq("status", "new");
      setNewEnq(e.count ?? 0);
      const s = await sb().from("site_settings").select("key", { count: "exact", head: true });
      setSeeded((s.count ?? 0) > 0);
    })();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-slate-900">Dashboard</h1>
      <p className="mt-1 text-sm text-slate-600">Yahan se website ka poora content manage hota hai. Save karte hi website par change dikhne lagta hai.</p>

      {seeded === false && (
        <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          Database khaali hai. Supabase SQL Editor me <code>supabase/seed.sql</code> run karo taaki maujooda website ka content yahan load ho jaye.
        </p>
      )}

      <Link href="/admin/enquiries" className="mt-6 flex items-center gap-4 rounded-2xl bg-white p-5 ring-1 ring-slate-200 transition hover:shadow-md">
        <span className={`grid h-12 w-12 place-items-center rounded-xl ${newEnq ? "bg-red-100 text-red-600" : "bg-slate-100 text-slate-500"}`}><Inbox /></span>
        <span><span className="block text-2xl font-extrabold">{newEnq}</span><span className="text-sm text-slate-600">naye enquiries (reply baaki)</span></span>
      </Link>

      <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-3">
        {Object.entries(RESOURCES).map(([k, r]) => (
          <Link key={k} href={`/admin/content/${k}`} className="rounded-2xl bg-white p-5 ring-1 ring-slate-200 transition hover:shadow-md">
            <span className="block text-3xl font-extrabold text-brand">{counts ? counts[r.table] : "-"}</span>
            <span className="text-sm font-semibold text-slate-700">{r.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
