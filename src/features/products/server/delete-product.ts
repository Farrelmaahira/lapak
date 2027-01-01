import ApiError from "@/lib/api/api-error";
import store from "@/lib/dummy-store";

export default async function deleteProduct(id: string) {
  const index = store.products.findIndex((product) => product.id === id);
  if (index === -1) throw new ApiError(404, "Dagangan ini sudah tidak ada");
  store.products.splice(index, 1);
}
