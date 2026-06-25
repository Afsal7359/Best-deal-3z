import { NextResponse } from "next/server";
import { getAdminUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase-admin";

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);
}

function parseProduct(body: any) {
  return {
    title: String(body.title ?? "").trim(),
    description: String(body.description ?? ""),
    features: Array.isArray(body.features)
      ? body.features
      : String(body.features ?? "")
          .split("\n")
          .map((s: string) => s.trim())
          .filter(Boolean),
    price: Math.max(0, Math.round(Number(body.price) || 0)),
    compare_at_price: body.compare_at_price ? Math.round(Number(body.compare_at_price)) : null,
    images: Array.isArray(body.images)
      ? body.images
      : String(body.images ?? "")
          .split("\n")
          .map((s: string) => s.trim())
          .filter(Boolean),
    stock: Math.max(0, Math.round(Number(body.stock) || 0)),
    featured: Boolean(body.featured),
    active: body.active === undefined ? true : Boolean(body.active),
  };
}

export async function POST(req: Request) {
  if (!(await getAdminUser())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const body = await req.json();
    const p = parseProduct(body);
    if (!p.title) return NextResponse.json({ error: "Title is required." }, { status: 400 });

    const sb = createAdminClient();
    const slug = slugify(p.title) + "-" + Math.random().toString(36).slice(2, 8);
    const { data, error } = await sb.from("products").insert({ ...p, slug }).select().single();
    if (error) throw error;
    return NextResponse.json({ product: data });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Could not create product." }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  if (!(await getAdminUser())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const body = await req.json();
    if (!body.id) return NextResponse.json({ error: "Missing id." }, { status: 400 });
    const p = parseProduct(body);
    const sb = createAdminClient();
    const { data, error } = await sb.from("products").update(p).eq("id", body.id).select().single();
    if (error) throw error;
    return NextResponse.json({ product: data });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Could not update product." }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  if (!(await getAdminUser())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const { id } = await req.json();
    if (!id) return NextResponse.json({ error: "Missing id." }, { status: 400 });
    const sb = createAdminClient();
    const { error } = await sb.from("products").delete().eq("id", id);
    if (error) throw error;
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Could not delete product." }, { status: 500 });
  }
}
