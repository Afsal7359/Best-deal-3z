"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase-browser";

export default function AdminSignOut() {
  const router = useRouter();
  async function signOut() {
    const sb = createClient();
    await sb.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }
  return (
    <button onClick={signOut} className="text-sm font-semibold underline text-white/80 hover:text-white">
      Sign out
    </button>
  );
}
