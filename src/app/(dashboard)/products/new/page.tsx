import type { Metadata } from "next";
import FormCard from "@/components/molecules/form-card";
import PageTemplate from "@/components/templates/page-template";
import ProductForm from "@/features/products/components/product-form";

export const metadata: Metadata = { title: "Tambah dagangan" };

export default function NewProductPage() {
  return (
    <PageTemplate title="Tambah dagangan" description="Harga belum termasuk PBJT.">
      <FormCard>
        <ProductForm />
      </FormCard>
    </PageTemplate>
  );
}
