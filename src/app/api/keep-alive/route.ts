import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase-admin";

// Prevents Supabase free-tier projects from pausing after ~7 days of inactivity.
// A scheduled cron (Vercel Cron or GitHub Actions) hits this once a day. The
// write keeps the database genuinely "active", not just the API gateway.
//
// Protected by a secret so randoms can't spam it.
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const auth = req.headers.get("authorization");
  const url = new URL(req.url);
  const tokenFromQuery = url.searchParams.get("token");

  // Accept either our own KEEP_ALIVE_SECRET (query or Bearer) or Vercel's built-in
  // CRON_SECRET (Vercel sends `Authorization: Bearer <CRON_SECRET>` on cron calls).
  // If neither secret is configured, the endpoint is open (fine for a hobby project).
  const keepAlive = process.env.KEEP_ALIVE_SECRET;
  const cronSecret = process.env.CRON_SECRET;
  const allowed =
    (!keepAlive && !cronSecret) ||
    (keepAlive && (auth === `Bearer ${keepAlive}` || tokenFromQuery === keepAlive)) ||
    (cronSecret && auth === `Bearer ${cronSecret}`);

  if (!allowed) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const sb = createAdminClient();

    // 1) A write so the DB registers real activity
    const { error: upErr } = await sb
      .from("heartbeat")
      .update({ pinged_at: new Date().toISOString() })
      .eq("id", 1);
    if (upErr) throw upErr;

    // 2) A read so the API path is exercised too
    const { data, error: selErr } = await sb
      .from("heartbeat")
      .select("pinged_at")
      .eq("id", 1)
      .single();
    if (selErr) throw selErr;

    return NextResponse.json({ ok: true, pinged_at: data?.pinged_at });
  } catch (e) {
    console.error("keep-alive failed", e);
    return NextResponse.json({ ok: false, error: "DB ping failed" }, { status: 500 });
  }
}
