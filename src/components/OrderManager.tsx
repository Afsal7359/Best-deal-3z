"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Order } from "@/lib/types";
import { rupees } from "@/lib/types";

const STATUSES: Order["status"][] = ["pending", "confirmed", "shipped", "delivered", "cancelled"];

const STATUS_STYLE: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  confirmed: "bg-blue-100 text-blue-800",
  shipped: "bg-purple-100 text-purple-800",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-700",
};

// Normalise an Indian phone to wa.me format (digits, with 91 country code).
function waNumber(phone: string): string {
  const digits = (phone || "").replace(/\D/g, "");
  if (digits.length === 10) return "91" + digits;
  return digits;
}

// Build a readable order summary message for WhatsApp.
function orderMessage(o: Order): string {
  const lines = [
    `Hi ${o.customer_name}! 👋`,
    `Here are your *BEST DEAL* order details:`,
    ``,
    `🧾 Order: ${o.order_number}`,
    `📦 Status: ${o.status}`,
    ``,
    `Items:`,
    ...o.items.map((it) => `• ${it.title} × ${it.qty} — ${rupees(it.price * it.qty)}`),
    ``,
    `Total: ${rupees(o.total)} (${o.payment_method})`,
    `Ship to: ${o.address}, ${o.city} — ${o.pincode}`,
    ``,
    `Thank you for shopping with us! 🛍️`,
  ];
  return lines.join("\n");
}

export default function OrderManager({ orders }: { orders: Order[] }) {
  const router = useRouter();
  const [open, setOpen] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  async function updateStatus(id: string, status: string) {
    await fetch("/api/admin/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    router.refresh();
  }

  async function copyId(orderNumber: string) {
    try {
      await navigator.clipboard.writeText(orderNumber);
      setCopied(orderNumber);
      setTimeout(() => setCopied((c) => (c === orderNumber ? null : c)), 1500);
    } catch {
      /* clipboard blocked — ignore */
    }
  }

  function sendWhatsApp(o: Order) {
    const num = waNumber(o.phone);
    const url = `https://wa.me/${num}?text=${encodeURIComponent(orderMessage(o))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <div>
      <h1 className="text-2xl sm:text-3xl font-black mb-6">Orders</h1>

      <div className="space-y-3">
        {orders.length === 0 && (
          <div className="bg-white rounded-2xl p-8 text-center text-muted">No orders yet.</div>
        )}
        {orders.map((o) => (
          <div key={o.id} className="bg-white rounded-2xl overflow-hidden">
            <button
              onClick={() => setOpen(open === o.id ? null : o.id)}
              className="w-full flex flex-wrap items-center gap-3 p-4 text-left"
            >
              <span className="font-black">{o.order_number}</span>
              <span className={`text-xs font-bold px-2 py-1 rounded ${STATUS_STYLE[o.status]}`}>
                {o.status}
              </span>
              <span className="text-sm text-muted">{o.customer_name}</span>
              <span className="ml-auto font-bold">{rupees(o.total)}</span>
              <span className="text-xs text-muted hidden sm:block">
                {new Date(o.created_at).toLocaleDateString("en-IN")}
              </span>
            </button>

            {open === o.id && (
              <div className="border-t p-4 space-y-5 text-sm">
                {/* Quick actions */}
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => copyId(o.order_number)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-lg border border-black/15 hover:bg-soft"
                  >
                    {copied === o.order_number ? "✓ Copied" : "📋 Copy order ID"}
                  </button>
                  <button
                    onClick={() => sendWhatsApp(o)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-lg bg-[#25D366] text-white hover:opacity-90"
                  >
                    💬 Send details on WhatsApp
                  </button>
                  <a
                    href={`tel:${o.phone}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-lg border border-black/15 hover:bg-soft"
                  >
                    📞 Call {o.phone}
                  </a>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <div className="font-bold mb-2">Customer</div>
                    <p className="text-muted leading-relaxed">
                      {o.customer_name}<br />
                      {o.phone}{o.email ? ` · ${o.email}` : ""}<br />
                      {o.address}, {o.city} — {o.pincode}<br />
                      Payment: {o.payment_method}
                    </p>

                    <div className="font-bold mt-4 mb-2">Update status</div>
                    <div className="flex flex-wrap gap-2">
                      {STATUSES.map((s) => (
                        <button
                          key={s}
                          onClick={() => updateStatus(o.id, s)}
                          className={`text-xs font-bold px-3 py-1.5 rounded-full border ${
                            o.status === s ? "bg-ink text-white border-ink" : "border-black/15"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="font-bold mb-2">Items</div>
                    <div className="space-y-2">
                      {o.items.map((it, i) => (
                        <div key={i} className="flex justify-between">
                          <span className="pr-2">{it.title} × {it.qty}</span>
                          <span className="font-semibold whitespace-nowrap">{rupees(it.price * it.qty)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t mt-3 pt-2 flex justify-between font-black">
                      <span>Total</span><span>{rupees(o.total)}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
