import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { SUPABASE_URL, SUPABASE_ANON_KEY, hasSupabase } from "@/lib/supabase-env";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9\s-]{8,15}$/;

// Best-effort in-memory rate limit (per server instance): 5 enquiries / 10 min / IP.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  if (!hasSupabase) {
    return NextResponse.json({ error: "Enquiry service is not configured yet." }, { status: 503 });
  }
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success, store nothing.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ error: "Too many enquiries. Please try again later." }, { status: 429 });

  const row = {
    name: clean(body.name, 120),
    phone: clean(body.phone, 30),
    email: clean(body.email, 200).toLowerCase(),
    company: clean(body.company, 200),
    service: clean(body.service, 200),
    message: clean(body.message, 3000),
    source: clean(body.source, 40) || "website",
  };
  if (row.name.length < 2) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (!PHONE_RE.test(row.phone)) return NextResponse.json({ error: "Enter a valid phone number." }, { status: 400 });
  if (!EMAIL_RE.test(row.email)) return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  if (row.message.length < 5) return NextResponse.json({ error: "Please describe your requirement." }, { status: 400 });

  const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
  const { error } = await sb.from("enquiries").insert(row);
  if (error) {
    console.error("[enquiry] insert failed:", error.message);
    return NextResponse.json({ error: "Could not save your enquiry right now. Please try again." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
