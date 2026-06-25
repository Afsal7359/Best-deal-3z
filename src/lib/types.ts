export type Product = {
  id: string;
  title: string;
  slug: string;
  description: string;
  features: string[];
  price: number;
  compare_at_price: number | null;
  images: string[];
  stock: number;
  featured: boolean;
  active: boolean;
  rating: number;
  reviews_count: number;
  created_at: string;
};

export type CartItem = {
  id: string;
  title: string;
  price: number;
  image: string;
  slug: string;
  qty: number;
};

export type OrderItem = {
  id: string;
  title: string;
  price: number;
  qty: number;
  image: string;
};

export type Order = {
  id: string;
  order_number: string;
  customer_name: string;
  email: string | null;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  payment_method: "COD" | "PREPAID";
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
  created_at: string;
};

// All editable site content lives here. Stored as one JSON row in the
// `settings` table and edited from /admin/settings.
export type SiteSettings = {
  // Brand
  brand_name: string;       // text logo / store name
  logo_url: string;         // optional image logo (overrides text when set)
  primary_color: string;    // hex — drives buttons, header, footer, marquee
  // Hero / banner
  hero_eyebrow: string;
  hero_title: string;
  hero_subtitle: string;
  hero_cta_label: string;
  hero_image: string;       // optional background image for the hero
  // About page
  about_title: string;
  about_body: string;       // supports blank lines between paragraphs
  // Contact page
  contact_intro: string;
  contact_hours: string;
  // Scrolling marquee bar
  marquee_messages: string[];
  // Footer
  footer_tagline: string;
  // Contact
  contact_phone: string;
  contact_email: string;
  contact_address: string;
  // WhatsApp (digits incl. country code, e.g. 919876543210)
  whatsapp_number: string;
  whatsapp_message: string;
  // Store WhatsApp that receives new orders from checkout
  order_whatsapp: string;
  // Socials (full URLs; blank = hide the icon)
  social_instagram: string;
  social_facebook: string;
  social_youtube: string;
  social_x: string;
};

export const DEFAULT_SETTINGS: SiteSettings = {
  brand_name: "BEST DEAL",
  logo_url: "",
  primary_color: "#0a0a0a",
  hero_eyebrow: "Toys · Drones · RC Gear",
  hero_title: "The good stuff, delivered to your door — cash on delivery.",
  hero_subtitle:
    "Free shipping across India. Pay when it arrives. Easy returns if it's not for you.",
  hero_cta_label: "Shop the catalog",
  hero_image: "",
  about_title: "About us",
  about_body:
    "BEST DEAL brings fun toys, drones and RC gear to your door across India. We focus on fast dispatch, free shipping and a no-stress cash-on-delivery experience.\n\nNot happy with something? Our return and refund window has you covered.",
  contact_intro:
    "Questions about an order or a product? Reach out and we'll get back within 24 hours.",
  contact_hours: "Mon–Sat, 10am–7pm IST",
  marquee_messages: [
    "FREE SHIPPING",
    "CASH ON DELIVERY",
    "RETURN AND REFUND AVAILABLE",
    "FAST HOME DELIVERY",
  ],
  footer_tagline:
    "Toys, drones and RC gear delivered across India. Free shipping, cash on delivery and easy returns.",
  contact_phone: "+91 90000 00000",
  contact_email: "support@bestdeal.in",
  contact_address: "India",
  whatsapp_number: "917994867698",
  whatsapp_message: "Hi! I have a question about my order.",
  order_whatsapp: "917994867698",
  social_instagram: "",
  social_facebook: "",
  social_youtube: "",
  social_x: "",
};

export function discountPercent(price: number, compareAt: number | null): number | null {
  if (!compareAt || compareAt <= price) return null;
  return Math.round(((compareAt - price) / compareAt) * 100);
}

export function rupees(n: number): string {
  return "Rs. " + n.toLocaleString("en-IN") + ".00";
}
