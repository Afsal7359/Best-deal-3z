import { NextResponse } from "next/server";
import { getAdminUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase-admin";
import { DEFAULT_SETTINGS, type SiteSettings } from "@/lib/types";

// Coerce an incoming body into a clean SiteSettings object. Unknown keys are
// dropped; missing keys fall back to defaults so the row is always complete.
function parseSettings(body: any): SiteSettings {
  const str = (v: any, d: string) => (typeof v === "string" ? v : d);
  const arr = (v: any, d: string[]) =>
    Array.isArray(v)
      ? v.map((x) => String(x).trim()).filter(Boolean)
      : typeof v === "string"
      ? v.split("\n").map((s) => s.trim()).filter(Boolean)
      : d;
  return {
    brand_name: str(body.brand_name, DEFAULT_SETTINGS.brand_name).trim() || DEFAULT_SETTINGS.brand_name,
    logo_url: str(body.logo_url, "").trim(),
    primary_color: str(body.primary_color, DEFAULT_SETTINGS.primary_color).trim() || DEFAULT_SETTINGS.primary_color,
    hero_eyebrow: str(body.hero_eyebrow, DEFAULT_SETTINGS.hero_eyebrow),
    hero_title: str(body.hero_title, DEFAULT_SETTINGS.hero_title),
    hero_subtitle: str(body.hero_subtitle, DEFAULT_SETTINGS.hero_subtitle),
    hero_cta_label: str(body.hero_cta_label, DEFAULT_SETTINGS.hero_cta_label),
    hero_image: str(body.hero_image, "").trim(),
    about_title: str(body.about_title, DEFAULT_SETTINGS.about_title),
    about_body: str(body.about_body, DEFAULT_SETTINGS.about_body),
    contact_intro: str(body.contact_intro, DEFAULT_SETTINGS.contact_intro),
    contact_hours: str(body.contact_hours, DEFAULT_SETTINGS.contact_hours),
    marquee_messages: arr(body.marquee_messages, DEFAULT_SETTINGS.marquee_messages),
    footer_tagline: str(body.footer_tagline, DEFAULT_SETTINGS.footer_tagline),
    contact_phone: str(body.contact_phone, ""),
    contact_email: str(body.contact_email, ""),
    contact_address: str(body.contact_address, ""),
    whatsapp_number: str(body.whatsapp_number, "").replace(/[^0-9]/g, ""),
    whatsapp_message: str(body.whatsapp_message, DEFAULT_SETTINGS.whatsapp_message),
    order_whatsapp: (str(body.order_whatsapp, "").replace(/[^0-9]/g, "")) || DEFAULT_SETTINGS.order_whatsapp,
    social_instagram: str(body.social_instagram, "").trim(),
    social_facebook: str(body.social_facebook, "").trim(),
    social_youtube: str(body.social_youtube, "").trim(),
    social_x: str(body.social_x, "").trim(),
  };
}

export async function PUT(req: Request) {
  if (!(await getAdminUser())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const body = await req.json();
    const settings = parseSettings(body);
    const sb = createAdminClient();
    const { error } = await sb
      .from("settings")
      .upsert({ id: 1, data: settings, updated_at: new Date().toISOString() });
    if (error) throw error;
    return NextResponse.json({ settings });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Could not save settings. Did you run supabase/settings.sql?" },
      { status: 500 }
    );
  }
}
