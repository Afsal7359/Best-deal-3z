import type { Order } from "@/lib/types";
import { rupees } from "@/lib/types";

const STEPS: Order["status"][] = ["pending", "confirmed", "shipped", "delivered"];
const LABELS: Record<string, string> = {
  pending: "Order placed",
  confirmed: "Confirmed",
  shipped: "Shipped",
  delivered: "Delivered",
};

export default function OrderSummary({ order }: { order: Order }) {
  const currentIndex =
    order.status === "cancelled" ? -1 : STEPS.indexOf(order.status);

  return (
    <div className="bg-soft rounded-2xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
        <h2 className="text-xl font-black">Order {order.order_number}</h2>
        <span className="text-sm text-muted">
          {new Date(order.created_at).toLocaleDateString("en-IN", {
            day: "numeric", month: "short", year: "numeric",
          })}
        </span>
      </div>
      <p className="text-muted mb-6">{order.payment_method === "COD" ? "Cash on Delivery" : "Prepaid"}</p>

      {/* Progress */}
      {order.status === "cancelled" ? (
        <div className="bg-red-50 text-red-700 font-bold rounded-xl px-4 py-3 mb-6">
          This order was cancelled.
        </div>
      ) : (
        <div className="relative flex justify-between mb-8">
          <div className="absolute top-4 left-[8%] right-[8%] h-[3px] bg-black/15" />
          <div
            className="absolute top-4 left-[8%] h-[3px] bg-ink transition-all"
            style={{ width: `${(currentIndex / (STEPS.length - 1)) * 84}%` }}
          />
          {STEPS.map((s, i) => (
            <div key={s} className="relative z-10 flex flex-col items-center text-center w-1/4">
              <div className={`w-8 h-8 rounded-full grid place-items-center text-xs font-bold ${
                i <= currentIndex ? "bg-ink text-white" : "bg-white border-2 border-black/15 text-muted"
              }`}>
                {i <= currentIndex ? "✓" : i + 1}
              </div>
              <span className="mt-2 text-xs font-bold">{LABELS[s]}</span>
            </div>
          ))}
        </div>
      )}

      {/* Items */}
      <div className="divide-y border-t">
        {order.items.map((it, idx) => (
          <div key={idx} className="flex items-center gap-3 py-3">
            <div className="w-14 h-14 bg-white rounded-lg overflow-hidden shrink-0">
              {it.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={it.image} alt={it.title} className="h-full w-full object-cover" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-sm line-clamp-1">{it.title}</div>
              <div className="text-xs text-muted">Qty {it.qty}</div>
            </div>
            <div className="font-bold text-sm">{rupees(it.price * it.qty)}</div>
          </div>
        ))}
      </div>

      <div className="border-t mt-2 pt-4 flex justify-between text-lg font-black">
        <span>Total</span>
        <span>{rupees(order.total)}</span>
      </div>

      <div className="mt-6 text-sm text-muted">
        <div className="font-bold text-ink mb-1">Delivering to</div>
        {order.customer_name}, {order.phone}<br />
        {order.address}, {order.city} — {order.pincode}
      </div>
    </div>
  );
}
