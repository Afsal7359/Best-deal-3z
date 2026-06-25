"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { rupees } from "@/lib/types";

export default function CartPage() {
  const { items, subtotal, setQty, remove } = useCart();

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="text-3xl font-black mb-3">Your cart is empty</h1>
        <p className="text-muted mb-8">Add something you like and it&apos;ll show up here.</p>
        <Link href="/products" className="bg-ink text-white font-bold px-10 py-4 rounded-2xl inline-block">
          Browse the catalog
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-4 sm:px-6 py-14">
      <h1 className="text-3xl sm:text-4xl font-black mb-10">Your cart</h1>

      <div className="grid lg:grid-cols-[1fr_320px] gap-10">
        <div className="divide-y">
          {items.map((item) => (
            <div key={item.id} className="flex gap-4 py-5">
              <div className="w-24 h-24 bg-soft shrink-0 overflow-hidden rounded-lg">
                {item.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <Link href={`/products/${item.slug}`} className="font-bold leading-snug hover:underline line-clamp-2">
                  {item.title}
                </Link>
                <div className="font-extrabold mt-1">{rupees(item.price)}</div>
                <div className="flex items-center gap-3 mt-3">
                  <div className="flex items-center border rounded-full">
                    <button onClick={() => setQty(item.id, item.qty - 1)} className="w-9 h-9 font-bold text-lg">−</button>
                    <span className="w-8 text-center font-bold">{item.qty}</span>
                    <button onClick={() => setQty(item.id, item.qty + 1)} className="w-9 h-9 font-bold text-lg">+</button>
                  </div>
                  <button onClick={() => remove(item.id)} className="text-sm text-muted hover:text-ink underline">
                    Remove
                  </button>
                </div>
              </div>
              <div className="font-extrabold whitespace-nowrap">{rupees(item.price * item.qty)}</div>
            </div>
          ))}
        </div>

        <aside className="bg-soft rounded-2xl p-6 h-fit">
          <div className="flex justify-between mb-2">
            <span className="text-muted">Subtotal</span>
            <span className="font-bold">{rupees(subtotal)}</span>
          </div>
          <div className="flex justify-between mb-2">
            <span className="text-muted">Shipping</span>
            <span className="font-bold text-green-600">FREE</span>
          </div>
          <div className="border-t my-4" />
          <div className="flex justify-between text-lg font-black mb-6">
            <span>Total</span>
            <span>{rupees(subtotal)}</span>
          </div>
          <Link href="/checkout" className="block text-center bg-ink text-white font-bold py-4 rounded-2xl hover:opacity-90">
            Checkout
          </Link>
        </aside>
      </div>
    </section>
  );
}
