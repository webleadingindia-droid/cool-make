"use client";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, Image as ImageIcon, Inbox, LayoutDashboard, LogOut, Menu, X } from "lucide-react";
import { hasSupabase } from "@/lib/supabase-env";
import { sb } from "./api";
import { RESOURCES, SETTINGS_SECTIONS } from "./config";
import { btnPrimary, inputCls } from "./Field";

type Status = "loading" | "out" | "denied" | "ok";

function Login({ denied, onDone }: { denied: boolean; onDone: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState(denied ? "Yeh account admin list me nahi hai. Admin email add karne ke liye SETUP guide dekho." : "");
  const [busy, setBusy] = useState(false);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true); setErr("");
    const { error } = await sb().auth.signInWithPassword({ email: email.trim(), password });
    setBusy(false);
    if (error) setErr(error.message === "Invalid login credentials" ? "Email ya password galat hai." : error.message);
    else onDone();
  };
  return (
    <div className="grid min-h-screen place-items-center bg-slate-100 p-4">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl bg-white p-7 shadow-xl">
        <h1 className="text-2xl font-extrabold text-slate-900">Admin login</h1>
        <p className="mt-1 text-sm text-slate-500">COLD MAKE website control panel</p>
        <label className="mt-6 block text-sm font-semibold text-slate-700">Email<input type="email" required autoComplete="username" className={`${inputCls} mt-1`} value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label className="mt-4 block text-sm font-semibold text-slate-700">Password<input type="password" required autoComplete="current-password" className={`${inputCls} mt-1`} value={password} onChange={(e) => setPassword(e.target.value)} /></label>
        {err && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{err}</p>}
        <button type="submit" disabled={busy} className={`${btnPrimary} mt-6 w-full`}>{busy ? "Signing in..." : "Sign in"}</button>
      </form>
    </div>
  );
}

export default function AdminShell({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<Status>("loading");
  const [email, setEmail] = useState("");
  const [open, setOpen] = useState(false);
  const path = usePathname();

  const check = async () => {
    const { data } = await sb().auth.getSession();
    if (!data.session) { setStatus("out"); return; }
    const { data: ok, error } = await sb().rpc("is_admin");
    if (error || ok !== true) { await sb().auth.signOut(); setStatus("denied"); return; }
    setEmail(data.session.user.email ?? "");
    setStatus("ok");
  };

  useEffect(() => {
    if (!hasSupabase) return;
    check();
    const { data: sub } = sb().auth.onAuthStateChange((evt) => { if (evt === "SIGNED_OUT") setStatus((s) => (s === "denied" ? s : "out")); });
    return () => sub.subscription.unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => { setOpen(false); }, [path]);

  if (!hasSupabase) {
    return (
      <div className="grid min-h-screen place-items-center bg-slate-100 p-4">
        <div className="max-w-md rounded-2xl bg-white p-7 shadow-xl">
          <h1 className="text-xl font-extrabold">Supabase connect nahi hai</h1>
          <p className="mt-3 text-sm text-slate-600">`.env.local` me <code>NEXT_PUBLIC_SUPABASE_URL</code> aur <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> daalo, phir server restart karo. Poori setup SETUP-HINDI.md me hai.</p>
        </div>
      </div>
    );
  }
  if (status === "loading") return <div className="grid min-h-screen place-items-center bg-slate-100 text-sm text-slate-500">Loading...</div>;
  if (status === "out" || status === "denied") return <Login denied={status === "denied"} onDone={check} />;

  const link = (href: string, label: string, icon?: ReactNode) => {
    const active = href === "/admin" ? path === "/admin" : path === href;
    return (
      <Link key={href} href={href} className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition ${active ? "bg-brand text-white" : "text-white/75 hover:bg-white/10 hover:text-white"}`}>
        {icon}{label}
      </Link>
    );
  };
  const groupHead = (t: string) => <p key={t} className="mb-1 mt-5 px-3 text-[11px] font-bold uppercase tracking-widest text-white/40">{t}</p>;
  const groups = ["Site", "Home page", "Pages"] as const;

  const nav = (
    <nav className="flex-1 overflow-y-auto px-3 pb-6">
      {link("/admin", "Dashboard", <LayoutDashboard size={16} />)}
      {link("/admin/enquiries", "Enquiries", <Inbox size={16} />)}
      {groupHead("Content")}
      {Object.entries(RESOURCES).map(([k, r]) => link(`/admin/content/${k}`, r.label))}
      {link("/admin/media", "Media library", <ImageIcon size={16} />)}
      {groups.map((g) => (
        <div key={g}>
          {groupHead(g)}
          {Object.entries(SETTINGS_SECTIONS).filter(([, s]) => s && s.group === g).map(([k, s]) => link(`/admin/site/${k}`, s!.label))}
        </div>
      ))}
    </nav>
  );

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col bg-navy lg:flex">
        <div className="px-6 py-5 text-lg font-extrabold text-white">COLD MAKE <span className="text-brand-bright">Admin</span></div>
        {nav}
        <div className="border-t border-white/10 p-3 text-sm text-white/70">
          <p className="truncate px-3 pb-2 text-xs">{email}</p>
          <a href="/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-white/10"><ExternalLink size={15} />View website</a>
          <button onClick={async () => { await sb().auth.signOut(); setStatus("out"); }} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 hover:bg-white/10"><LogOut size={15} />Sign out</button>
        </div>
      </aside>

      <header className="sticky top-0 z-30 flex h-14 items-center justify-between bg-navy px-4 text-white lg:hidden">
        <span className="font-extrabold">COLD MAKE <span className="text-brand-bright">Admin</span></span>
        <button aria-label="Menu" onClick={() => setOpen(!open)} className="rounded p-2">{open ? <X /> : <Menu />}</button>
      </header>
      {open && (
        <div className="fixed inset-x-0 bottom-0 top-14 z-30 flex flex-col bg-navy lg:hidden">
          {nav}
          <div className="border-t border-white/10 p-3 text-sm text-white/70">
            <a href="/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-3 py-2"><ExternalLink size={15} />View website</a>
            <button onClick={async () => { await sb().auth.signOut(); setStatus("out"); }} className="flex w-full items-center gap-2 px-3 py-2"><LogOut size={15} />Sign out</button>
          </div>
        </div>
      )}

      <main className="px-4 py-6 sm:px-8 lg:ml-64 lg:py-10">{children}</main>
    </div>
  );
}
