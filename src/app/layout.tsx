import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { getSettings } from "@/lib/settings";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

// Title/description follow the brand name set in admin settings.
export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return {
    title: `${s.brand_name} — Toys, Drones & RC Gear`,
    description: s.hero_subtitle,
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();
  return (
    <html lang="en" className={poppins.variable}>
      <body className="font-display" style={{ ["--brand" as any]: settings.primary_color }}>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
