import "server-only";
import { createAdminClient } from "@/lib/supabase-admin";
import { DEFAULT_SETTINGS, type SiteSettings } from "@/lib/types";

// Reads the single settings row and merges it over the defaults, so any key
// that isn't set (or if the table/row doesn't exist yet) falls back safely.
// Never throws — the storefront must render even before settings.sql is run.
export async function getSettings(): Promise<SiteSettings> {
  try {
    const sb = createAdminClient();
    const { data } = await sb.from("settings").select("data").eq("id", 1).maybeSingle();
    const stored = (data?.data ?? {}) as Partial<SiteSettings>;
    return { ...DEFAULT_SETTINGS, ...stored };
  } catch {
    return DEFAULT_SETTINGS;
  }
}
