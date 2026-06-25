// Branded full-section loading spinner. Uses the brand ink color.
export default function Spinner({ label = "Loading…" }: { label?: string }) {
  return (
    <div className="min-h-[55vh] grid place-items-center px-6">
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-12 w-12">
          <div className="absolute inset-0 rounded-full border-4 border-ink/15" />
          <div className="absolute inset-0 rounded-full border-4 border-ink border-t-transparent animate-spin" />
        </div>
        <p className="text-sm font-bold text-muted tracking-wide animate-pulse">{label}</p>
      </div>
    </div>
  );
}
