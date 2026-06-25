"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getSavedOrders, type SavedOrder } from "@/lib/order-history";
import { rupees } from "@/lib/types";

export default function MyOrdersPage() {
  const [orders, setOrders] = useState<SavedOrder[] | null>(null);

  useEffect(() => {
    setOrders(getSavedOrders());
  }, []);

  return (
    <section className="mx-auto max-w-2xl px-4 sm:px-6 py-14">
      <h1 className="text-3xl sm:text-4xl font-black mb-2">My orders</h1>
      <p className="text-muted mb-8">Orders you’ve placed on this device. Tap one to see full details.</p>

      {orders === null ? (
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-20 rounded-2xl bg-soft animate-pulse" />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-soft rounded-2xl p-10 text-center">
          <p className="font-bold text-lg">No orders yet</p>
          <p className="text-muted text-sm mt-1 mb-6">When you place an order it’ll show up here.</p>
          <Link href="/products" className="bg-ink text-white font-bold px-8 py-3 rounded-xl inline-block">
            Start shopping
          </Link>
          <p className="text-xs text-muted mt-6">
            Have an order number? <Link href="/track" className="underline">Track it here</Link>.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((o) => (
            <Link
              key={o.order_number}
              href={`/order/${o.order_number}`}
              className="flex items-center gap-4 bg-white border rounded-2xl p-4 hover:border-ink transition-colors"
            >
              <div className="h-12 w-12 rounded-xl bg-ink text-white grid place-items-center text-lg shrink-0">📦</div>
              <div className="min-w-0">
                <div className="font-black">{o.order_number}</div>
                <div className="text-xs text-muted">
                  {new Date(o.placed_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  {" · "}{o.item_count} item{o.item_count === 1 ? "" : "s"}
                </div>
              </div>
              <div className="ml-auto text-right">
                <div className="font-bold">{rupees(o.total)}</div>
                <div className="text-xs text-ink/60 font-semibold">View details →</div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
