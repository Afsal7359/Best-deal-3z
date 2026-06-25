import Link from "next/link";
import SocialIcons from "@/components/SocialIcons";
import { DEFAULT_SETTINGS, type SiteSettings } from "@/lib/types";

export default function Footer({ settings }: { settings?: SiteSettings }) {
  const s = settings ?? DEFAULT_SETTINGS;

  return (
    <footer className="mt-24 bg-ink text-white">
      <div className="text-center py-5 text-lg font-bold border-b border-white/10">
        Policies
      </div>
      <div className="mx-auto max-w-7xl px-6 py-12 grid gap-10 sm:grid-cols-4">
        <div className="sm:col-span-2">
          <div className="text-xl font-extrabold mb-3">{s.brand_name}</div>
          <p className="text-white/60 text-sm leading-relaxed max-w-sm">{s.footer_tagline}</p>
          <SocialIcons settings={s} />
        </div>
        <div>
          <div className="font-bold mb-3">Shop</div>
          <ul className="space-y-2 text-white/60 text-sm">
            <li><Link href="/products" className="hover:text-white">Catalog</Link></li>
            <li><Link href="/track" className="hover:text-white">Track Your Order</Link></li>
            <li><Link href="/cart" className="hover:text-white">Cart</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-bold mb-3">Contact</div>
          <ul className="space-y-2 text-white/60 text-sm">
            {s.contact_phone && (
              <li><a href={`tel:${s.contact_phone.replace(/\s+/g, "")}`} className="hover:text-white">{s.contact_phone}</a></li>
            )}
            {s.contact_email && (
              <li><a href={`mailto:${s.contact_email}`} className="hover:text-white">{s.contact_email}</a></li>
            )}
            {s.contact_address && <li className="text-white/60">{s.contact_address}</li>}
            <li><Link href="/contact" className="hover:text-white">Contact Us</Link></li>
            <li><Link href="/about" className="hover:text-white">About Us</Link></li>
          </ul>
        </div>
      </div>
      <div className="text-center text-white/40 text-xs pb-8">
        © {new Date().getFullYear()} {s.brand_name}. All rights reserved.
      </div>
    </footer>
  );
}
