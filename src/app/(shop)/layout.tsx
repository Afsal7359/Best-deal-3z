import Header from "@/components/Header";
import MarqueeBar from "@/components/MarqueeBar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { getSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export default async function ShopLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();
  return (
    <>
      <Header brandName={settings.brand_name} logoUrl={settings.logo_url} />
      <MarqueeBar messages={settings.marquee_messages} />
      <main className="min-h-[60vh]">{children}</main>
      <Footer settings={settings} />
      <WhatsAppButton number={settings.whatsapp_number} message={settings.whatsapp_message} />
    </>
  );
}
