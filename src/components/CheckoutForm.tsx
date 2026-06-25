"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { rupees } from "@/lib/types";
import { saveOrder } from "@/lib/order-history";

export default function CheckoutForm({ storeWhatsapp }: { storeWhatsapp: string }) {
  const { items, subtotal, clear } = useCart();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    customer_name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    pincode: "",
  });

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  // Compose the order message that gets sent to the store's WhatsApp.
  function buildMessage(orderNumber: string): string {
    const lines = [
      `*New order — BEST DEAL* 🛍️`,
      `Order: ${orderNumber}`,
      ``,
      `*Items:*`,
      ...items.map((i) => `• ${i.title} × ${i.qty} — ${rupees(i.price * i.qty)}`),
      ``,
      `*Total:* ${rupees(subtotal)} (Cash on Delivery)`,
      ``,
      `*Deliver to:*`,
      `${form.customer_name}`,
      `📞 ${form.phone}${form.email ? ` · ${form.email}` : ""}`,
      `${form.address}, ${form.city} — ${form.pincode}`,
    ];
    return lines.join("\n");
  }

  async function placeOrder() {
    setError("");
    if (items.length === 0) return setError("Your cart is empty.");
    if (!form.customer_name || !form.phone || !form.address || !form.city || !form.pincode) {
      return setError("Please fill in all the required fields.");
    }
    setSubmitting(true);
    try {
      // 1) Persist the order (admin sees it; customer can track it)
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, payment_method: "COD", items }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");

      // 2) Remember it on this device for "My Orders"
      saveOrder({
        order_number: data.order_number,
        total: subtotal,
        placed_at: new Date().toISOString(),
        item_count: items.reduce((n, i) => n + i.qty, 0),
      });

      // 3) Open WhatsApp to the store with the full order details
      const msg = encodeURIComponent(buildMessage(data.order_number));
      const wa = `https://wa.me/${storeWhatsapp}?text=${msg}`;
      window.open(wa, "_blank", "noopener,noreferrer");

      // 4) Clear cart and go to the confirmation page
      clear();
      router.push(`/order/${data.order_number}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not place the order.");
      setSubmitting(false);
    }
  }

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="text-3xl font-black mb-3">Nothing to check out</h1>
        <Link href="/products" className="bg-ink text-white font-bold px-10 py-4 rounded-2xl inline-block mt-4">
          Browse the catalog
        </Link>
      </section>
    );
  }

  const input = "w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-ink";

  return (
    <section className="mx-auto max-w-5xl px-4 sm:px-6 py-14">
      <h1 className="text-3xl sm:text-4xl font-black mb-10">Checkout</h1>

      <div className="grid lg:grid-cols-[1fr_360px] gap-10">
        {/* Form */}
        <div className="space-y-4">
          <h2 className="font-black text-lg">Delivery details</h2>
          <input className={input} placeholder="Full name *" value={form.customer_name} onChange={(e) => set("customer_name", e.target.value)} />
          <div className="grid sm:grid-cols-2 gap-4">
            <input className={input} placeholder="Phone number *" value={form.phone} onChange={(e) => set("phone", e.target.value)} />
            <input className={input} placeholder="Email (optional)" value={form.email} onChange={(e) => set("email", e.target.value)} />
          </div>
          <textarea className={input} rows={3} placeholder="Full address *" value={form.address} onChange={(e) => set("address", e.target.value)} />
          <div className="grid sm:grid-cols-2 gap-4">
            <input className={input} placeholder="City *" value={form.city} onChange={(e) => set("city", e.target.value)} />
            <input className={input} placeholder="Pincode *" value={form.pincode} onChange={(e) => set("pincode", e.target.value)} />
          </div>

          {/* Order via WhatsApp explainer */}
          <div className="flex items-start gap-3 border rounded-2xl px-4 py-4 bg-[#25D366]/5 border-[#25D366]/30">
            <span className="text-2xl">💬</span>
            <div>
              <div className="font-bold">Order on WhatsApp · Cash on Delivery</div>
              <div className="text-sm text-muted">
                Tap “Place order” and we’ll open WhatsApp with your order details so we can
                confirm it instantly. You pay cash when it arrives.
              </div>
            </div>
          </div>

          {error && <p className="text-red-600 font-semibold">{error}</p>}
        </div>

        {/* Summary */}
        <aside className="bg-soft rounded-2xl p-6 h-fit">
          <div className="space-y-3 mb-4">
            {items.map((i) => (
              <div key={i.id} className="flex justify-between text-sm">
                <span className="pr-2 line-clamp-1">{i.title} × {i.qty}</span>
                <span className="font-bold whitespace-nowrap">{rupees(i.price * i.qty)}</span>
              </div>
            ))}
          </div>
          <div className="border-t pt-4 flex justify-between mb-1">
            <span className="text-muted">Subtotal</span>
            <span className="font-bold">{rupees(subtotal)}</span>
          </div>
          <div className="flex justify-between mb-4">
            <span className="text-muted">Shipping</span>
            <span className="font-bold text-green-600">FREE</span>
          </div>
          <div className="flex justify-between text-lg font-black mb-6">
            <span>Total</span>
            <span>{rupees(subtotal)}</span>
          </div>
          <button
            onClick={placeOrder}
            disabled={submitting}
            className="w-full bg-[#25D366] text-white font-bold py-4 rounded-2xl hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {submitting ? "Placing order…" : "💬 Place order on WhatsApp"}
          </button>
        </aside>
      </div>
    </section>
  );
}
