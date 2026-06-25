const FALLBACK = [
  "FREE SHIPPING",
  "CASH ON DELIVERY",
  "RETURN AND REFUND AVAILABLE",
  "FAST HOME DELIVERY",
];

export default function MarqueeBar({ messages }: { messages?: string[] }) {
  const list = messages && messages.length > 0 ? messages : FALLBACK;
  // Duplicate the list so the -50% translate loops seamlessly
  const row = [...list, ...list, ...list, ...list];
  return (
    <div className="bg-ink text-white overflow-hidden">
      <div className="flex w-max animate-marquee py-3">
        {[...row, ...row].map((m, i) => (
          <span
            key={i}
            className="px-8 text-sm font-extrabold italic tracking-wide whitespace-nowrap"
          >
            {m}
          </span>
        ))}
      </div>
    </div>
  );
}
