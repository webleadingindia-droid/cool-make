import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const email = String(body?.email || "").trim().toLowerCase();

  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json(
      { error: "Enter a valid email address, like you@example.com." },
      { status: 400 }
    );
  }

  // Emails yahan save karne ka jagah. Abhi ye server log mein print hota hai.
  // Production mein WEBHOOK_URL set karo ya apna database/Mailchimp/Resend lagao.
  console.log("[subscribe]", email);

  const webhook = process.env.WEBHOOK_URL;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, at: new Date().toISOString() }),
      });
    } catch (err) {
      console.error("[subscribe] webhook failed", err);
      return NextResponse.json(
        { error: "Could not save your email right now. Please try again." },
        { status: 502 }
      );
    }
  }

  return NextResponse.json({ ok: true });
}
