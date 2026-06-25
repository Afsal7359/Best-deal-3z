import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase-admin";
import type { CartItem } from "@/lib/types";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { customer_name, email, phone, address, city, pincode, items, payment_method } = body as {
      customer_name: string;
      email?: string;
      phone: string;
      address: string;
      city: string;
      pincode: string;
      items: CartItem[];
      payment_method: "COD" | "PREPAID";
    };

    // Basic validation
    if (!customer_name || !phone || !address || !city || !pincode) {
      return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });
    }

    const sb = createAdminClient();

    // Re-price from the DB so the client can't tamper with prices
    const ids = items.map((i) => i.id);
    const { data: dbProducts, error: pErr } = await sb
      .from("products")
      .select("id,title,price,images,slug,stock,active")
      .in("id", ids);
    if (pErr) throw pErr;

    const priced = items
      .map((i) => {
        const p = dbProducts?.find((d) => d.id === i.id);
        if (!p || !p.active) return null;
        const qty = Math.max(1, Math.min(Number(i.qty) || 1, 50));
        return {
          id: p.id,
          title: p.title,
          price: p.price,
          qty,
          image: p.images?.[0] ?? "",
        };
      })
      .filter(Boolean) as { id: string; title: string; price: number; qty: number; image: string }[];

    if (priced.length === 0) {
      return NextResponse.json({ error: "No valid items in cart." }, { status: 400 });
    }

    const subtotal = priced.reduce((s, i) => s + i.price * i.qty, 0);
    const shipping = 0; // free shipping
    const total = subtotal + shipping;

    const { data: order, error } = await sb
      .from("orders")
      .insert({
        customer_name,
        email: email || null,
        phone,
        address,
        city,
        pincode,
        items: priced,
        subtotal,
        shipping,
        total,
        payment_method: payment_method === "PREPAID" ? "PREPAID" : "COD",
        status: "pending",
      })
      .select("order_number")
      .single();

    if (error) throw error;

    return NextResponse.json({ order_number: order.order_number });
  } catch (e) {
    console.error("order create error", e);
    return NextResponse.json({ error: "Could not place the order. Please try again." }, { status: 500 });
  }
}
