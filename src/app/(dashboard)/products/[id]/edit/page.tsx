import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FormCard from "@/components/molecules/form-card";
import PageTemplate from "@/components/templates/page-template";
import ProductForm from "@/features/products/components/product-form";
import getProduct from "@/features/products/server/get-product";

export const metadata: Metadata = { title: "Ubah dagangan" };

export default async function EditProductPage({ params }: PageProps<"/products/[id]/edit">) {
  const product = await getProduct((await params).id);
  if (!product) notFound();
  return (
    <PageTemplate title="Ubah dagangan" description="Harga belum termasuk PBJT.">
      <FormCard>
        <ProductForm product={product} />
      </FormCard>
    </PageTemplate>
  );
}
