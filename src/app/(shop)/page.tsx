import Link from "next/link";
import { getFeaturedProducts } from "@/lib/queries";
import { getSettings } from "@/lib/settings";
import ProductCard from "@/components/ProductCard";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [products, settings] = await Promise.all([getFeaturedProducts(8), getSettings()]);

  return (
    <>
      {/* Hero */}
      <section
        className="relative bg-ink text-white bg-cover bg-center"
        style={settings.hero_image ? { backgroundImage: `url(${settings.hero_image})` } : undefined}
      >
        {settings.hero_image && <div className="absolute inset-0 bg-black/60" />}
        <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-28 text-center">
          <p className="text-sm font-bold tracking-[0.3em] text-white/50 uppercase mb-4">
            {settings.hero_eyebrow}
          </p>
          <h1 className="text-4xl sm:text-6xl font-black leading-[1.05] max-w-3xl mx-auto">
            {settings.hero_title}
          </h1>
          <p className="mt-6 text-white/60 max-w-xl mx-auto">
            {settings.hero_subtitle}
          </p>
          <Link
            href="/products"
            className="inline-block mt-9 bg-white text-ink font-bold px-10 py-4 rounded-full hover:scale-[1.02] transition-transform"
          >
            {settings.hero_cta_label}
          </Link>
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-20">
        <h2 className="text-3xl sm:text-4xl font-black text-center mb-12">
          Featured collection
        </h2>

        {products.length === 0 ? (
          <p className="text-center text-muted">
            No products yet. Add some from the{" "}
            <Link href="/admin" className="underline">admin panel</Link>.
          </p>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}

        <div className="flex justify-center mt-12">
          <Link
            href="/products"
            className="bg-ink text-white font-bold px-12 py-4 rounded-2xl hover:opacity-90"
          >
            View all
          </Link>
        </div>
      </section>
    </>
  );
}
