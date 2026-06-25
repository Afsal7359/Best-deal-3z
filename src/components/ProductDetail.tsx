"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Product } from "@/lib/types";
import { rupees } from "@/lib/types";
import { useCart } from "@/context/CartContext";

function useCountdown() {
  // counts down to local end-of-cutoff (next 11h-ish) for the dispatch urgency banner
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const cutoff = useMemo(() => {
    const c = new Date();
    c.setHours(23, 59, 59, 0);
    return c;
  }, []);
  let diff = Math.max(0, Math.floor((cutoff.getTime() - now.getTime()) / 1000));
  const h = Math.floor(diff / 3600); diff -= h * 3600;
  const m = Math.floor(diff / 60); const s = diff - m * 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(h)} , ${pad(m)} , ${pad(s)}`;
}

function deliveryWindow() {
  const fmt = (d: Date) =>
    d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  const start = new Date(); start.setDate(start.getDate() + 3);
  const end = new Date(); end.setDate(end.getDate() + 5);
  const shipFrom = new Date(); shipFrom.setDate(shipFrom.getDate() + 1);
  const shipTo = new Date(); shipTo.setDate(shipTo.getDate() + 3);
  return {
    delivery: `${fmt(start)} - ${fmt(end)}`,
    ordered: fmt(new Date()),
    shipped: `${fmt(shipFrom)} - ${fmt(shipTo)}`,
    delivered: `${fmt(start)} - ${fmt(end)}`,
  };
}

const PAYMENTS = ["Mastercard", "Visa", "G Pay", "Paytm", "PhonePe"];

export default function ProductDetail({ product }: { product: Product }) {
  const { add } = useCart();
  const router = useRouter();
  const countdown = useCountdown();
  const dates = useMemo(deliveryWindow, []);
  const [active, setActive] = useState(0);
  const [adding, setAdding] = useState(false);

  const images = product.images?.length ? product.images : [""];

  function handleAdd() {
    add(product, 1);
    setAdding(true);
    setTimeout(() => setAdding(false), 1200);
  }
  function handleBuyNow() {
    add(product, 1);
    router.push("/checkout");
  }

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
        {/* Gallery */}
        <div>
          <div className="grid grid-cols-2 gap-3">
            {images.slice(0, 4).map((src, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`aspect-square overflow-hidden bg-soft border-2 ${
                  active === i ? "border-ink" : "border-transparent"
                }`}
              >
                {src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={src} alt={`${product.title} ${i + 1}`} className="h-full w-full object-cover" />
                ) : (
                  <div className="h-full w-full grid place-items-center text-muted text-sm">No image</div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Buy box */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-yellow-500 text-lg">★★★★★</span>
            <span className="text-sm font-semibold">
              Rated {product.rating}/5 ({product.reviews_count.toLocaleString("en-IN")}+ Verified Customers)
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black leading-tight">{product.title}</h1>

          <div className="mt-4 flex items-baseline gap-3">
            {product.compare_at_price && (
              <span className="strike text-muted text-xl font-bold">
                {rupees(product.compare_at_price)}
              </span>
            )}
            <span className="text-2xl font-black">{rupees(product.price)}</span>
          </div>

          {product.features?.length > 0 && (
            <ul className="mt-7 space-y-3">
              {product.features.map((f, i) => (
                <li key={i} className="font-bold text-[15px] flex items-start gap-2">
                  <span className="text-ink">✦</span> {f}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-8 space-y-3">
            <button
              onClick={handleAdd}
              className="w-full bg-ink text-white text-lg font-bold py-5 rounded-2xl hover:opacity-90 transition"
            >
              {adding ? "Added ✓" : "Add to cart"}
            </button>
            <button
              onClick={handleBuyNow}
              className="w-full bg-white text-ink text-lg font-bold py-5 rounded-2xl border-[3px] border-ink hover:bg-ink hover:text-white transition"
            >
              Buy it now
            </button>
          </div>

          <p className="mt-6 text-sm">
            Order within the next <span className="font-extrabold">{countdown}</span> for dispatch today
          </p>
          <p className="text-sm">
            You&apos;ll receive your package between{" "}
            <span className="font-extrabold">{dates.delivery}</span>
          </p>

          {/* Timeline */}
          <div className="mt-6 border rounded-2xl p-6">
            <div className="relative flex items-start justify-between">
              <div className="absolute top-5 left-[10%] right-[10%] h-[2px] bg-ink" />
              {[
                { label: "Ordered", date: dates.ordered, icon: "🛒" },
                { label: "Shipped", date: dates.shipped, icon: "🚚" },
                { label: "Delivered", date: dates.delivered, icon: "📍" },
              ].map((step) => (
                <div key={step.label} className="relative z-10 flex flex-col items-center w-1/3">
                  <div className="w-10 h-10 rounded-full bg-ink text-white grid place-items-center text-base">
                    {step.icon}
                  </div>
                  <span className="mt-2 font-bold text-sm">{step.label}</span>
                  <span className="text-xs text-muted text-center">{step.date}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Secure checkout */}
          <div className="mt-8 text-center">
            <p className="font-semibold mb-3">Secure Checkout With</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {PAYMENTS.map((p) => (
                <span
                  key={p}
                  className="px-4 py-2 border rounded-lg text-xs font-bold text-muted bg-white"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      {product.description && (
        <div className="mt-16 max-w-3xl">
          <h2 className="text-xl font-black mb-3">Description</h2>
          <p className="text-muted leading-relaxed">{product.description}</p>
        </div>
      )}
    </section>
  );
}
