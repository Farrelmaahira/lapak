"use client";

import DetailList from "@/components/molecules/detail-list";
import FormActions from "@/components/molecules/form-actions";
import useApiAction from "@/hooks/use-api-action";
import api from "@/lib/api-client";
import formatRupiah from "@/lib/format";
import type { Product } from "../schema";

interface ProductDeleteFormProps {
  product: Product;
}

export default function ProductDeleteForm({ product }: ProductDeleteFormProps) {
  const { run, isPending } = useApiAction();
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        run(() => api(`/products/${product.id}`, { method: "DELETE" }), {
          success: `${product.name} dihapus`,
          redirectTo: "/products",
        });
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
