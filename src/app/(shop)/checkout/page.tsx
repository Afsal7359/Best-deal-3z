import { getSettings } from "@/lib/settings";
import CheckoutForm from "@/components/CheckoutForm";

export const dynamic = "force-dynamic";

export default async function CheckoutPage() {
  const settings = await getSettings();
  return <CheckoutForm storeWhatsapp={settings.order_whatsapp} />;
}
