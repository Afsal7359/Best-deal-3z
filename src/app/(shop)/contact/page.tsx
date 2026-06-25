import { getSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const s = await getSettings();
  const wa = (s.whatsapp_number || "").replace(/[^0-9]/g, "");

  return (
    <section className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-3xl sm:text-4xl font-black mb-6">Contact us</h1>
      <p className="text-muted mb-8">{s.contact_intro}</p>
      <ul className="space-y-3 font-semibold">
        {s.contact_email && (
          <li>Email: <a className="underline" href={`mailto:${s.contact_email}`}>{s.contact_email}</a></li>
        )}
        {s.contact_phone && (
          <li>Phone: <a className="underline" href={`tel:${s.contact_phone.replace(/\s+/g, "")}`}>{s.contact_phone}</a></li>
        )}
        {wa && (
          <li>WhatsApp: <a className="underline" href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer">Chat with us</a></li>
        )}
        {s.contact_address && <li>Address: {s.contact_address}</li>}
        {s.contact_hours && <li>Hours: {s.contact_hours}</li>}
      </ul>
    </section>
  );
}
