import useApiAction from "@/hooks/use-api-action";
import api from "@/lib/api-client";
import type { Product } from "../schema";

export default function useDeleteProduct({ id, name }: Product) {
  const { run, isPending } = useApiAction();

  const remove = () =>
    run(() => api(`/products/${id}`, { method: "DELETE" }), {
      success: {
        illustration: "zombieing",
        title: "Dagangan dihapus",
        description: `${name} sudah keluar dari daftar daganganmu.`,
      },
      failure: "Dagangan gagal dihapus",
      redirectTo: "/products",
    });

  return { remove, isPending };
}
