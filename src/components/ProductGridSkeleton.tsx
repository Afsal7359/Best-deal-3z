// Shimmer placeholder cards shown while a product grid loads.
export default function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="rounded-2xl overflow-hidden bg-white border">
          <div className="aspect-square bg-soft animate-pulse" />
          <div className="p-4 space-y-2">
            <div className="h-4 w-3/4 bg-soft rounded animate-pulse" />
            <div className="h-4 w-1/2 bg-soft rounded animate-pulse" />
            <div className="h-6 w-1/3 bg-soft rounded animate-pulse mt-3" />
          </div>
        </div>
      ))}
    </div>
  );
}
