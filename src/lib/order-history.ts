"use client";

// Lightweight client-side order history kept in localStorage so a customer can
// see the orders they placed on this device anytime (no login needed). The
// authoritative data still lives in Supabase; this just stores the order numbers
// (and a little summary) to list + deep-link into /order/[number].

export type SavedOrder = {
  order_number: string;
  total: number;
  placed_at: string; // ISO
  item_count: number;
};

const KEY = "bestdeal_orders_v1";

export function getSavedOrders(): SavedOrder[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as SavedOrder[]) : [];
  } catch {
    return [];
  }
}

export function saveOrder(o: SavedOrder) {
  if (typeof window === "undefined") return;
  try {
    const existing = getSavedOrders().filter((x) => x.order_number !== o.order_number);
    const next = [o, ...existing].slice(0, 50);
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage full / blocked — ignore */
  }
}
