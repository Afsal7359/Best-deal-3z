import { getAllProducts } from "@/lib/queries";
import ProductCard from "@/components/ProductCard";

export const revalidate = 60;

export default async function CatalogPage() {
  const products = await getAllProducts();

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
      <h1 className="text-3xl sm:text-4xl font-black mb-2">Catalog</h1>
      <p className="text-muted mb-10">{products.length} products</p>

      {products.length === 0 ? (
        <p className="text-muted">No products available right now.</p>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}
