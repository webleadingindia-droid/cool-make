import { createClient } from "@supabase/supabase-js";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./supabase-env";

/** Server-side read-only client (anon key). Responses are cached by Next for 60s and
 *  purged instantly when the admin saves something (see /api/revalidate). */
export function publicClient() {
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => fetch(input, { ...(init as object), next: { revalidate: 60 } } as RequestInit),
    },
  });
}

/** Client that acts as a logged-in user (used by API routes to verify the admin token). */
export function userClient(accessToken: string) {
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { Authorization: `Bearer ${accessToken}` } },
  });
}
