import store from "@/lib/dummy-store";
import type { Product, ProductInput } from "../schema";

export default async function createProduct(
  input: ProductInput,
): Promise<Product> {
  const product = {
    ...input,
    id: crypto.randomUUID(),
    revenue: 0,
    previousRevenue: 0,
  };
  store.products.push(product);
  return product;
}
