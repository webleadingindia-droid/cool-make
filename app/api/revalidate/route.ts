import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { userClient } from "@/lib/supabase-public";
import { hasSupabase } from "@/lib/supabase-env";

export const runtime = "nodejs";

/** Called by the admin panel after every save so the public site updates instantly. */
export async function POST(request: Request) {
  const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!hasSupabase || !token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { data, error } = await userClient(token).rpc("is_admin");
  if (error || data !== true) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}
