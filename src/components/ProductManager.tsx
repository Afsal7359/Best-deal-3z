"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Product } from "@/lib/types";
import { rupees } from "@/lib/types";
import ImageUpload from "@/components/ImageUpload";

type Draft = {
  id?: string;
  title: string;
  description: string;
  features: string;
  price: string;
  compare_at_price: string;
  images: string;
  stock: string;
  featured: boolean;
  active: boolean;
};

const empty: Draft = {
  title: "", description: "", features: "", price: "", compare_at_price: "",
  images: "", stock: "100", featured: true, active: true,
};

// Module-scope so it isn't recreated each render (that would steal input focus).
function Labeled({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm font-bold mb-1">{label}</span>
      {hint && <span className="block text-xs text-muted mb-1.5">{hint}</span>}
      {children}
    </label>
  );
}

function toDraft(p: Product): Draft {
  return {
    id: p.id,
    title: p.title,
    description: p.description ?? "",
    features: (p.features ?? []).join("\n"),
    price: String(p.price),
    compare_at_price: p.compare_at_price ? String(p.compare_at_price) : "",
    images: (p.images ?? []).join("\n"),
    stock: String(p.stock),
    featured: p.featured,
    active: p.active,
  };
}

export default function ProductManager({ products }: { products: Product[] }) {
  const router = useRouter();
  const [editing, setEditing] = useState<Draft | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function save() {
    if (!editing) return;
    setBusy(true); setError("");
    const method = editing.id ? "PUT" : "POST";
    const res = await fetch("/api/admin/products", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...editing,
        price: Number(editing.price),
        compare_at_price: editing.compare_at_price ? Number(editing.compare_at_price) : null,
        stock: Number(editing.stock),
      }),
    });
    const data = await res.json();
    setBusy(false);
    if (!res.ok) { setError(data.error || "Save failed."); return; }
    setEditing(null);
    router.refresh();
  }

  async function del(id: string) {
    if (!confirm("Delete this product? This can't be undone.")) return;
    await fetch("/api/admin/products", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    router.refresh();
  }

  const field = "w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ink";

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl sm:text-3xl font-black">Products</h1>
        <button onClick={() => setEditing({ ...empty })} className="bg-ink text-white font-bold px-5 py-2.5 rounded-xl">
          + Add product
        </button>
      </div>

      <div className="bg-white rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-soft text-left">
            <tr>
              <th className="p-4 font-bold">Product</th>
              <th className="p-4 font-bold">Price</th>
              <th className="p-4 font-bold hidden sm:table-cell">Stock</th>
              <th className="p-4 font-bold hidden sm:table-cell">Flags</th>
              <th className="p-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {products.length === 0 && (
              <tr><td colSpan={5} className="p-8 text-center text-muted">No products yet.</td></tr>
            )}
            {products.map((p) => (
              <tr key={p.id}>
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-soft rounded-lg overflow-hidden shrink-0">
                      {p.images?.[0] && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={p.images[0]} alt="" className="h-full w-full object-cover" />
                      )}
                    </div>
                    <span className="font-semibold line-clamp-2 max-w-xs">{p.title}</span>
                  </div>
                </td>
                <td className="p-4 font-bold whitespace-nowrap">{rupees(p.price)}</td>
                <td className="p-4 hidden sm:table-cell">{p.stock}</td>
                <td className="p-4 hidden sm:table-cell text-xs">
                  {p.featured && <span className="bg-ink text-white px-2 py-0.5 rounded mr-1">Featured</span>}
                  {!p.active && <span className="bg-red-100 text-red-700 px-2 py-0.5 rounded">Hidden</span>}
                </td>
                <td className="p-4 text-right whitespace-nowrap">
                  <button onClick={() => setEditing(toDraft(p))} className="font-semibold underline mr-3">Edit</button>
                  <button onClick={() => del(p.id)} className="font-semibold text-red-600 underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Editor modal */}
      {editing && (
        <div className="fixed inset-0 bg-black/50 z-50 grid place-items-center p-4" onClick={() => !busy && setEditing(null)}>
          <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden" onClick={(e) => e.stopPropagation()}>
            {/* Sticky header */}
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <div>
                <h2 className="text-xl font-black">{editing.id ? "Edit product" : "New product"}</h2>
                <p className="text-xs text-muted">{editing.id ? "Update the details below and save." : "Fill in the details to add a product to your store."}</p>
              </div>
              <button onClick={() => !busy && setEditing(null)} aria-label="Close" className="h-9 w-9 grid place-items-center rounded-full hover:bg-soft text-xl">×</button>
            </div>

            {/* Scrollable body */}
            <div className="overflow-y-auto px-6 py-5 space-y-6">
              {/* Basics */}
              <section className="space-y-3">
                <h3 className="text-sm font-black uppercase tracking-wide text-muted">Basic details</h3>
                <Labeled label="Product name" hint="Shown as the product title across the store.">
                  <input className={field} placeholder="e.g. E88 Pro Foldable 4K Camera Drone" value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} />
                </Labeled>
                <Labeled label="Short description">
                  <textarea className={field} rows={2} placeholder="A one or two line summary shown on the product page." value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} />
                </Labeled>
                <Labeled label="Key features" hint="One feature per line — shown as bullet points.">
                  <textarea className={field} rows={4} placeholder={"Dual 4K camera\nOptical flow hovering\nFoldable, pocket-sized"} value={editing.features} onChange={(e) => setEditing({ ...editing, features: e.target.value })} />
                </Labeled>
              </section>

              {/* Images */}
              <section className="space-y-2">
                <h3 className="text-sm font-black uppercase tracking-wide text-muted">Product images</h3>
                <ImageUpload
                  label="Upload product images"
                  multiple
                  value={editing.images.split("\n").map((s) => s.trim()).filter(Boolean)}
                  onChange={(urls) => setEditing({ ...editing, images: urls.join("\n") })}
                />
                <textarea className={field} rows={2} placeholder="…or paste image URLs (one per line)" value={editing.images} onChange={(e) => setEditing({ ...editing, images: e.target.value })} />
                <p className="text-xs text-muted">The first image is used as the main thumbnail.</p>
              </section>

              {/* Pricing & stock */}
              <section className="space-y-3">
                <h3 className="text-sm font-black uppercase tracking-wide text-muted">Pricing & stock</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <Labeled label="Selling price (₹)">
                    <input className={field} inputMode="numeric" placeholder="1799" value={editing.price} onChange={(e) => setEditing({ ...editing, price: e.target.value })} />
                  </Labeled>
                  <Labeled label="MRP / was price (₹)" hint="Optional — shown struck-through.">
                    <input className={field} inputMode="numeric" placeholder="2399" value={editing.compare_at_price} onChange={(e) => setEditing({ ...editing, compare_at_price: e.target.value })} />
                  </Labeled>
                  <Labeled label="Stock quantity">
                    <input className={field} inputMode="numeric" placeholder="100" value={editing.stock} onChange={(e) => setEditing({ ...editing, stock: e.target.value })} />
                  </Labeled>
                </div>
              </section>

              {/* Visibility */}
              <section className="space-y-3">
                <h3 className="text-sm font-black uppercase tracking-wide text-muted">Visibility</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className={`flex items-start gap-3 border rounded-xl p-3 cursor-pointer ${editing.featured ? "border-ink bg-soft" : ""}`}>
                    <input type="checkbox" className="mt-1" checked={editing.featured} onChange={(e) => setEditing({ ...editing, featured: e.target.checked })} />
                    <span><span className="font-bold block">Featured</span><span className="text-xs text-muted">Show on the homepage featured row.</span></span>
                  </label>
                  <label className={`flex items-start gap-3 border rounded-xl p-3 cursor-pointer ${editing.active ? "border-ink bg-soft" : ""}`}>
                    <input type="checkbox" className="mt-1" checked={editing.active} onChange={(e) => setEditing({ ...editing, active: e.target.checked })} />
                    <span><span className="font-bold block">Active</span><span className="text-xs text-muted">Visible in the store. Uncheck to hide it.</span></span>
                  </label>
                </div>
              </section>

              {error && <p className="text-red-600 text-sm font-semibold">{error}</p>}
            </div>

            {/* Sticky footer */}
            <div className="flex gap-3 px-6 py-4 border-t bg-white">
              <button onClick={save} disabled={busy} className="flex-1 bg-ink text-white font-bold py-3 rounded-xl disabled:opacity-50">
                {busy ? "Saving…" : editing.id ? "Save changes" : "Add product"}
              </button>
              <button onClick={() => setEditing(null)} disabled={busy} className="px-6 border-2 border-ink font-bold rounded-xl">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
