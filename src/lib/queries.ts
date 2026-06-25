import "server-only";
import { createAdminClient } from "@/lib/supabase-admin";
import type { Product, Order } from "@/lib/types";

export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  const sb = createAdminClient();
  const { data } = await sb
    .from("products")
    .select("*")
    .eq("active", true)
    .eq("featured", true)
    .order("created_at", { ascending: true })
    .limit(limit);
  return (data as Product[]) ?? [];
}

export async function getAllProducts(): Promise<Product[]> {
  const sb = createAdminClient();
  const { data } = await sb
    .from("products")
    .select("*")
    .eq("active", true)
    .order("created_at", { ascending: false });
  return (data as Product[]) ?? [];
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const sb = createAdminClient();
  const { data } = await sb
    .from("products")
    .select("*")
    .eq("slug", slug)
    .eq("active", true)
    .maybeSingle();
  return (data as Product) ?? null;
}

export async function getOrderByNumber(orderNumber: string): Promise<Order | null> {
  const sb = createAdminClient();
  const { data } = await sb
    .from("orders")
    .select("*")
    .eq("order_number", orderNumber.trim().toUpperCase())
    .maybeSingle();
  return (data as Order) ?? null;
}
