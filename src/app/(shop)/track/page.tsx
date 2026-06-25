import { getOrderByNumber } from "@/lib/queries";
import OrderSummary from "@/components/OrderSummary";

export const dynamic = "force-dynamic";

export default async function TrackPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const q = searchParams.q?.trim();
  const order = q ? await getOrderByNumber(q) : null;

  return (
    <section className="mx-auto max-w-2xl px-4 sm:px-6 py-14">
      <h1 className="text-3xl sm:text-4xl font-black mb-2">Track your order</h1>
      <p className="text-muted mb-8">Enter the order number from your confirmation (e.g. DS-1A2B3C4D).</p>

      {/* GET form keeps it shareable and works without JS */}
      <form className="flex gap-3 mb-10">
        <input
          name="q"
          defaultValue={q}
          placeholder="DS-XXXXXXXX"
          className="flex-1 border rounded-xl px-4 py-3 uppercase focus:outline-none focus:ring-2 focus:ring-ink"
        />
        <button className="bg-ink text-white font-bold px-8 rounded-xl">Track</button>
      </form>

      {q && !order && (
        <div className="bg-soft rounded-2xl p-8 text-center">
          <p className="font-bold">No order found for “{q}”.</p>
          <p className="text-muted text-sm mt-1">Double-check the number and try again.</p>
        </div>
      )}

      {order && <OrderSummary order={order} />}
    </section>
  );
}
