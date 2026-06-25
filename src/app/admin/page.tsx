import Link from "next/link";
import { createAdminClient } from "@/lib/supabase-admin";
import { rupees } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const sb = createAdminClient();

  const [{ count: productCount }, { data: orders }] = await Promise.all([
    sb.from("products").select("*", { count: "exact", head: true }),
    sb.from("orders").select("total,status,created_at").order("created_at", { ascending: false }),
  ]);

  const all = orders ?? [];
  const revenue = all
    .filter((o) => o.status !== "cancelled")
    .reduce((s, o) => s + (o.total ?? 0), 0);
  const pending = all.filter((o) => o.status === "pending").length;

  const stats = [
    { label: "Revenue", value: rupees(revenue) },
    { label: "Orders", value: String(all.length) },
    { label: "Pending", value: String(pending) },
    { label: "Products", value: String(productCount ?? 0) },
  ];

  return (
    <div>
      <h1 className="text-2xl sm:text-3xl font-black mb-8">Dashboard</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-2xl p-6">
            <div className="text-sm text-muted font-semibold">{s.label}</div>
            <div className="text-2xl font-black mt-1">{s.value}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/admin/products" className="bg-ink text-white font-bold px-6 py-3 rounded-xl">
          Manage products
        </Link>
        <Link href="/admin/orders" className="bg-white border-2 border-ink font-bold px-6 py-3 rounded-xl">
          View orders
        </Link>
      </div>
    </div>
  );
}
