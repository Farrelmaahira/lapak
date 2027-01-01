import type { Metadata } from "next";
import { Suspense } from "react";
import FormCard from "@/components/molecules/form-card";
import PageTemplate from "@/components/templates/page-template";
import ProductEditSection from "@/features/products/components/product-edit-section";
import ProductFormSkeleton from "@/features/products/components/product-form-skeleton";

export const metadata: Metadata = { title: "Ubah dagangan" };

export default function EditProductPage({ params }: PageProps<"/products/[id]/edit">) {
  return (
    <PageTemplate title="Ubah dagangan" description="Harga belum termasuk PBJT.">
      <FormCard>
        <Suspense fallback={<ProductFormSkeleton />}>
          <ProductEditSection params={params} />
        </Suspense>
      </FormCard>
    </PageTemplate>
  );
}
