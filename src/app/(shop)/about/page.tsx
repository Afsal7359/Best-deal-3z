import { getSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const s = await getSettings();
  const paragraphs = s.about_body.split(/\n\s*\n/).filter(Boolean);

  return (
    <section className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-3xl sm:text-4xl font-black mb-6">{s.about_title}</h1>
      {paragraphs.map((p, i) => (
        <p key={i} className="text-muted leading-relaxed mb-4 whitespace-pre-line">
          {p}
        </p>
      ))}
    </section>
  );
}
