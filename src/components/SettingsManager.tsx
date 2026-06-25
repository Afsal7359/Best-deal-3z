"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { SiteSettings } from "@/lib/types";
import ImageUpload from "@/components/ImageUpload";

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-bold mb-1">{label}</span>
      {hint && <span className="block text-xs text-muted mb-2">{hint}</span>}
      {children}
    </label>
  );
}

const input =
  "w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ink";

// Defined at module scope (NOT inside the component) — otherwise it would be a new
// function on every render, remounting its inputs and stealing focus on each keystroke.
function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="bg-white rounded-2xl p-6 space-y-4">
      <h2 className="text-lg font-black">{title}</h2>
      {children}
    </section>
  );
}

export default function SettingsManager({ initial }: { initial: SiteSettings }) {
  const router = useRouter();
  const [s, setS] = useState<SiteSettings>(initial);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  function set<K extends keyof SiteSettings>(key: K, value: SiteSettings[K]) {
    setS((prev) => ({ ...prev, [key]: value }));
  }

  async function save() {
    setSaving(true);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...s,
          marquee_messages: s.marquee_messages, // already an array
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Save failed");
      setMsg({ ok: true, text: "Saved! Refresh the storefront to see changes." });
      router.refresh();
    } catch (e: any) {
      setMsg({ ok: false, text: e.message });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <Card title="Brand & logo">
        <Field label="Store name (text logo)">
          <input className={input} value={s.brand_name} onChange={(e) => set("brand_name", e.target.value)} />
        </Field>
        <Field label="Logo image" hint="Optional. If set, the image is shown instead of the text logo.">
          <ImageUpload
            label="Upload logo"
            value={s.logo_url ? [s.logo_url] : []}
            onChange={(urls) => set("logo_url", urls[0] ?? "")}
          />
          <input className={`${input} mt-2`} value={s.logo_url} onChange={(e) => set("logo_url", e.target.value)} placeholder="…or paste an image URL" />
        </Field>
        <Field label="Primary / brand color" hint="Used for buttons, header hover, footer and the marquee bar.">
          <div className="flex items-center gap-3">
            <input type="color" value={s.primary_color} onChange={(e) => set("primary_color", e.target.value)} className="h-11 w-14 rounded-lg border cursor-pointer" />
            <input className={input} value={s.primary_color} onChange={(e) => set("primary_color", e.target.value)} />
          </div>
        </Field>
      </Card>

      <Card title="Homepage banner">
        <Field label="Eyebrow (small text above heading)">
          <input className={input} value={s.hero_eyebrow} onChange={(e) => set("hero_eyebrow", e.target.value)} />
        </Field>
        <Field label="Heading">
          <textarea className={input} rows={2} value={s.hero_title} onChange={(e) => set("hero_title", e.target.value)} />
        </Field>
        <Field label="Subtitle">
          <textarea className={input} rows={2} value={s.hero_subtitle} onChange={(e) => set("hero_subtitle", e.target.value)} />
        </Field>
        <Field label="Button label">
          <input className={input} value={s.hero_cta_label} onChange={(e) => set("hero_cta_label", e.target.value)} />
        </Field>
        <Field label="Banner background image" hint="Optional. Shown behind the banner with a dark overlay for readable text.">
          <ImageUpload
            label="Upload banner image"
            value={s.hero_image ? [s.hero_image] : []}
            onChange={(urls) => set("hero_image", urls[0] ?? "")}
          />
          <input className={`${input} mt-2`} value={s.hero_image} onChange={(e) => set("hero_image", e.target.value)} placeholder="…or paste an image URL" />
        </Field>
      </Card>

      <Card title="Scrolling bar (marquee)">
        <Field label="Messages" hint="One message per line.">
          <textarea
            className={input}
            rows={4}
            value={s.marquee_messages.join("\n")}
            onChange={(e) => set("marquee_messages", e.target.value.split("\n"))}
          />
        </Field>
      </Card>

      <Card title="About page">
        <Field label="Heading">
          <input className={input} value={s.about_title} onChange={(e) => set("about_title", e.target.value)} />
        </Field>
        <Field label="Body text" hint="Leave a blank line between paragraphs.">
          <textarea className={input} rows={6} value={s.about_body} onChange={(e) => set("about_body", e.target.value)} />
        </Field>
      </Card>

      <Card title="Contact page">
        <Field label="Intro text">
          <textarea className={input} rows={2} value={s.contact_intro} onChange={(e) => set("contact_intro", e.target.value)} />
        </Field>
        <Field label="Working hours">
          <input className={input} value={s.contact_hours} onChange={(e) => set("contact_hours", e.target.value)} />
        </Field>
      </Card>

      <Card title="Contact details">
        <Field label="Phone number">
          <input className={input} value={s.contact_phone} onChange={(e) => set("contact_phone", e.target.value)} />
        </Field>
        <Field label="Email">
          <input className={input} value={s.contact_email} onChange={(e) => set("contact_email", e.target.value)} />
        </Field>
        <Field label="Address">
          <input className={input} value={s.contact_address} onChange={(e) => set("contact_address", e.target.value)} />
        </Field>
        <Field label="Footer tagline">
          <textarea className={input} rows={2} value={s.footer_tagline} onChange={(e) => set("footer_tagline", e.target.value)} />
        </Field>
      </Card>

      <Card title="WhatsApp">
        <Field label="Order WhatsApp number" hint="Where new orders are sent from checkout. Digits with country code, no + or spaces. e.g. 917994867698.">
          <input className={input} value={s.order_whatsapp} onChange={(e) => set("order_whatsapp", e.target.value)} placeholder="917994867698" />
        </Field>
        <Field label="Support WhatsApp number" hint="For the floating chat button. Leave blank to hide it.">
          <input className={input} value={s.whatsapp_number} onChange={(e) => set("whatsapp_number", e.target.value)} placeholder="919876543210" />
        </Field>
        <Field label="Pre-filled support message">
          <input className={input} value={s.whatsapp_message} onChange={(e) => set("whatsapp_message", e.target.value)} />
        </Field>
      </Card>

      <Card title="Social media links">
        <p className="text-xs text-muted -mt-2">Paste the full URL. Leave blank to hide that icon.</p>
        <Field label="Instagram">
          <input className={input} value={s.social_instagram} onChange={(e) => set("social_instagram", e.target.value)} placeholder="https://instagram.com/..." />
        </Field>
        <Field label="Facebook">
          <input className={input} value={s.social_facebook} onChange={(e) => set("social_facebook", e.target.value)} placeholder="https://facebook.com/..." />
        </Field>
        <Field label="YouTube">
          <input className={input} value={s.social_youtube} onChange={(e) => set("social_youtube", e.target.value)} placeholder="https://youtube.com/@..." />
        </Field>
        <Field label="X (Twitter)">
          <input className={input} value={s.social_x} onChange={(e) => set("social_x", e.target.value)} placeholder="https://x.com/..." />
        </Field>
      </Card>

      <div className="sticky bottom-0 bg-soft/90 backdrop-blur py-4 flex items-center gap-4">
        <button
          onClick={save}
          disabled={saving}
          className="bg-ink text-white font-bold px-8 py-3 rounded-xl disabled:opacity-50"
        >
          {saving ? "Saving…" : "Save changes"}
        </button>
        {msg && (
          <span className={`text-sm font-semibold ${msg.ok ? "text-green-600" : "text-red-600"}`}>
            {msg.text}
          </span>
        )}
      </div>
    </div>
  );
}
