import type { Product } from "../schema";
import getProducts from "./products.service";

export default async function getProduct(
  id: string,
): Promise<Product | undefined> {
  return (await getProducts()).find((product) => product.id === id);
}
