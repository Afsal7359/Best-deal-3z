import Link from "next/link";
import type { Product } from "@/lib/types";
import { discountPercent, rupees } from "@/lib/types";

export default function ProductCard({ product }: { product: Product }) {
  const off = discountPercent(product.price, product.compare_at_price);
  const img = product.images?.[0];

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="relative aspect-square overflow-hidden bg-soft">
        {img ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={img}
            alt={product.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full grid place-items-center text-muted text-sm">
            No image
          </div>
        )}
        {off && (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-ink text-white text-xs font-bold px-3 py-1.5 rounded-full">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <path d="M21 12.3 11.7 3H3v8.7L12.3 21a1 1 0 0 0 1.4 0l7.3-7.3a1 1 0 0 0 0-1.4ZM7 9a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z" />
            </svg>
            Save {off}%
          </span>
        )}
      </div>
      <div className="bg-soft px-4 pt-4 pb-5">
        <h3 className="font-bold leading-snug text-[15px] sm:text-base min-h-[2.5em]">
          {product.title}
        </h3>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-lg font-extrabold">{rupees(product.price)}</span>
          {product.compare_at_price && (
            <span className="strike text-muted text-sm font-semibold">
              {rupees(product.compare_at_price)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
