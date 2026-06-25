import ProductGridSkeleton from "@/components/ProductGridSkeleton";

export default function Loading() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      <div className="h-9 w-48 bg-soft rounded animate-pulse mb-8" />
      <ProductGridSkeleton count={8} />
    </section>
  );
}
