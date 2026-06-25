import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-[60vh] grid place-items-center px-6 text-center">
      <div>
        <div className="text-6xl font-black mb-3">404</div>
        <p className="text-muted mb-8">We couldn&apos;t find that page.</p>
        <Link href="/" className="bg-ink text-white font-bold px-8 py-3 rounded-2xl">
          Back to home
        </Link>
      </div>
    </section>
  );
}
