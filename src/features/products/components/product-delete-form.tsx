"use client";

import DetailList from "@/components/molecules/detail-list";
import FormActions from "@/components/molecules/form-actions";
import formatRupiah from "@/lib/format";
import useDeleteProduct from "../hooks/use-delete-product";
import type { Product } from "../schema";

interface ProductDeleteFormProps {
  product: Product;
}

export default function ProductDeleteForm({ product }: ProductDeleteFormProps) {
  const { remove, isPending } = useDeleteProduct(product);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        remove();
      }}
    >
      <DetailList
        items={[
          { label: "Nama", value: product.name },
          { label: "Harga", value: formatRupiah(product.price) },
          { label: "PBJT", value: product.isPbjt ? "Kena" : "Tidak" },
          { label: "Omzet bulan ini", value: formatRupiah(product.revenue) },
        ]}
      />
      <FormActions
        label="Hapus"
        isPending={isPending}
        cancelHref="/products"
        isDestructive
      />
    </form>
  );
}
