import useApiAction from "@/hooks/use-api-action";
import useZodForm from "@/hooks/use-zod-form";
import api from "@/lib/api-client";
import { productFormSchema, type Product } from "../schema";

/** Tanpa `product` berarti menambah dagangan baru. */
export default function useProductForm(product?: Product) {
  const { run, isPending } = useApiAction();
  const { errors, onSubmit } = useZodForm(productFormSchema, (body) =>
    run(
      () =>
        product
          ? api(`/products/${product.id}`, { method: "PUT", body })
          : api("/products", { method: "POST", body }),
      { success: `${body.name} disimpan`, redirectTo: "/products" },
    ),
  );
  return { errors, isPending, onSubmit };
}
