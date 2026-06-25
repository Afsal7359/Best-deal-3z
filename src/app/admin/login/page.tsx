"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase-browser";

export default function AdminLogin() {
  const router = useRouter();
  const params = useSearchParams();
  const redirect = params.get("redirect") || "/admin";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function signIn() {
    setError("");
    setLoading(true);
    const sb = createClient();
    const { error } = await sb.auth.signInWithPassword({ email, password });
    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }
    router.push(redirect);
    router.refresh();
  }

  return (
    <section className="min-h-[70vh] grid place-items-center px-6">
      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-black mb-1">Store admin</h1>
        <p className="text-muted mb-8 text-sm">Sign in to manage products and orders.</p>

        <div className="space-y-3">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-ink"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && signIn()}
            className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-ink"
          />
          {error && <p className="text-red-600 text-sm font-semibold">{error}</p>}
          <button
            onClick={signIn}
            disabled={loading}
            className="w-full bg-ink text-white font-bold py-3 rounded-xl disabled:opacity-50"
          >
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </div>

        <p className="text-xs text-muted mt-6 leading-relaxed">
          Create your admin user in Supabase → Authentication → Users → Add user,
          then add that email to <code>ADMIN_EMAILS</code>.
        </p>
      </div>
    </section>
  );
}
