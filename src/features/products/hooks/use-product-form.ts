import useApiAction from "@/hooks/use-api-action";
import useZodForm from "@/hooks/use-zod-form";
import api from "@/lib/api-client";
import { productFormSchema, type Product } from "../schema";

/** Tanpa `product` berarti menambah dagangan baru. */
export default function useProductForm(product?: Product) {
  const { run, isPending } = useApiAction();
  const { errors, onSubmit } = useZodForm(productFormSchema, (body) => {
    if (product) {
      run(() => api(`/products/${product.id}`, { method: "PUT", body }), {
        success: {
          illustration: "plant",
          title: "Dagangan diubah",
          description: `Perubahan ${body.name} sudah disimpan.`,
        },
        failure: "Dagangan gagal diubah",
        redirectTo: "/products",
      });
      return;
    }
    run(() => api("/products", { method: "POST", body }), {
      success: {
        illustration: "ice-cream",
        title: "Dagangan ditambahkan",
        description: `${body.name} sudah masuk daftar daganganmu.`,
      },
      failure: "Dagangan gagal ditambahkan",
      redirectTo: "/products",
    });
  });
  return { errors, isPending, onSubmit };
}
