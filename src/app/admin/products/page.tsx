import { createAdminClient } from "@/lib/supabase-admin";
import ProductManager from "@/components/ProductManager";
import type { Product } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const sb = createAdminClient();
  const { data } = await sb.from("products").select("*").order("created_at", { ascending: false });
  return <ProductManager products={(data as Product[]) ?? []} />;
}
