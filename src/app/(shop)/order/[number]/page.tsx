import Link from "next/link";
import { notFound } from "next/navigation";
import { getOrderByNumber } from "@/lib/queries";
import OrderSummary from "@/components/OrderSummary";

export const dynamic = "force-dynamic";

export default async function OrderPage({ params }: { params: { number: string } }) {
  const order = await getOrderByNumber(params.number);
  if (!order) notFound();

  return (
    <section className="mx-auto max-w-2xl px-4 sm:px-6 py-14">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-ink text-white rounded-full grid place-items-center text-3xl mx-auto mb-4">✓</div>
        <h1 className="text-3xl font-black">Thank you!</h1>
        <p className="text-muted mt-2">
          Your order is confirmed. Save your order number to track it anytime.
        </p>
      </div>

      <OrderSummary order={order} />

      <div className="flex flex-col sm:flex-row gap-3 mt-8">
        <Link href="/track" className="flex-1 text-center bg-ink text-white font-bold py-4 rounded-2xl">
          Track this order
        </Link>
        <Link href="/products" className="flex-1 text-center border-2 border-ink font-bold py-4 rounded-2xl">
          Keep shopping
        </Link>
      </div>
    </section>
  );
}
