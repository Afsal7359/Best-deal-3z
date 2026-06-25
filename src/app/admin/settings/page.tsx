import { getSettings } from "@/lib/settings";
import SettingsManager from "@/components/SettingsManager";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const settings = await getSettings();

  return (
    <div>
      <h1 className="text-2xl sm:text-3xl font-black mb-2">Site settings</h1>
      <p className="text-muted mb-8 text-sm">
        Edit your logo, colors, banner, contact info, WhatsApp and social links.
        Changes appear on the storefront after you save and refresh.
      </p>
      <SettingsManager initial={settings} />
    </div>
  );
}
