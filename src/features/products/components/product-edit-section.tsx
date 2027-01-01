import { notFound } from "next/navigation";
import getProduct from "../server/get-product";
import ProductForm from "./product-form";

interface ProductEditSectionProps {
  params: Promise<{ id: string }>;
}

export default async function ProductEditSection({ params }: ProductEditSectionProps) {
  const product = await getProduct((await params).id);
  if (!product) notFound();
  return <ProductForm product={product} />;
}
