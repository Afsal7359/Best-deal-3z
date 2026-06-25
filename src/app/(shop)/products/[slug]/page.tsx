import { notFound } from "next/navigation";
import { getProductBySlug } from "@/lib/queries";
import ProductDetail from "@/components/ProductDetail";

export const revalidate = 60;

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = await getProductBySlug(params.slug);
  if (!product) notFound();
  return <ProductDetail product={product} />;
}
