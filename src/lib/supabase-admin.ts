import { createClient } from "@supabase/supabase-js";

// SERVICE ROLE client — bypasses RLS. SERVER ONLY. Never import in a "use client" file.
// Used for: admin product/order management, order tracking lookups, keep-alive.
export function createAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } }
  );
}
