import ApiError from "@/lib/api/api-error";
import type { Product, ProductInput } from "../schema";
import getProduct from "./get-product";

export default async function updateProduct(
  id: string,
  input: ProductInput,
): Promise<Product> {
  const product = await getProduct(id);
  if (!product) throw new ApiError(404, "Dagangan ini sudah tidak ada");
  return Object.assign(product, input);
}
