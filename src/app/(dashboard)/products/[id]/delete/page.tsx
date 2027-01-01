import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FormCard from "@/components/molecules/form-card";
import PageTemplate from "@/components/templates/page-template";
import ProductDeleteForm from "@/features/products/components/product-delete-form";
import getProduct from "@/features/products/server/get-product";

export const metadata: Metadata = { title: "Hapus dagangan" };

export default async function DeleteProductPage({ params }: PageProps<"/products/[id]/delete">) {
  const product = await getProduct((await params).id);
  if (!product) notFound();
  return (
    <PageTemplate
      title={`Hapus ${product.name}?`}
      description="Transaksi yang sudah tercatat tidak ikut terhapus."
    >
      <FormCard>
        <ProductDeleteForm product={product} />
      </FormCard>
    </PageTemplate>
  );
}
