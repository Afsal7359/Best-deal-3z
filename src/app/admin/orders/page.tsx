import { createAdminClient } from "@/lib/supabase-admin";
import OrderManager from "@/components/OrderManager";
import type { Order } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  const sb = createAdminClient();
  const { data } = await sb.from("orders").select("*").order("created_at", { ascending: false });
  return <OrderManager orders={(data as Order[]) ?? []} />;
}
