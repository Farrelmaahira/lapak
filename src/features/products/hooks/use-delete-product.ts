import useApiAction from "@/hooks/use-api-action";
import api from "@/lib/api-client";
import type { Product } from "../schema";

export default function useDeleteProduct({ id, name }: Product) {
  const { run, isPending } = useApiAction();

  const remove = () =>
    run(() => api(`/products/${id}`, { method: "DELETE" }), {
      success: `${name} dihapus`,
      redirectTo: "/products",
    });

  return { remove, isPending };
}
