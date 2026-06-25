import "server-only";
import { createClient } from "@/lib/supabase-server";

// Returns the signed-in admin user, or null. An "admin" is any authenticated
// Supabase user whose email is in ADMIN_EMAILS (comma separated). If ADMIN_EMAILS
// is empty, any authenticated user is treated as admin (fine for a solo store).
export async function getAdminUser() {
  const sb = createClient();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) return null;

  const allow = (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);

  if (allow.length > 0 && !allow.includes((user.email ?? "").toLowerCase())) {
    return null;
  }
  return user;
}
