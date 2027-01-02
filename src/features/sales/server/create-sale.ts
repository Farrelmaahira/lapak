import getProducts from "@/features/products/server/products.service";
import ApiError from "@/lib/api/api-error";
import store from "@/lib/dummy-store";
import jakartaTime from "@/lib/jakarta-time";
import hitungTotal from "../domain/hitung-total";
import type { Sale, SaleInput } from "../schema";
import countSale from "./count-sale";

/** Harga dan tanda PBJT diambil dari daftar dagangan, bukan dari kiriman browser. */
export default async function createSale({ method, items }: SaleInput): Promise<Sale> {
  const products = await getProducts();
  const lines = items.map(({ productId, qty }) => {
    const product = products.find(({ id }) => id === productId);
    if (!product) throw new ApiError(422, "Ada dagangan yang sudah tidak ada di daftar");
    return { ...product, qty };
  });
  const sale: Sale = {
    id: crypto.randomUUID(),
    time: jakartaTime(),
    items: lines.map(({ name, qty }) => `${qty} ${name}`).join(", "),
    method,
    total: hitungTotal(lines),
    isPbjt: lines.some(({ isPbjt }) => isPbjt),
    lines: lines.map(({ id, price, qty }) => ({ productId: id, total: price * qty })),
  };
  store.sales.recent.unshift(sale);
  countSale(store, sale, 1);
  return sale;
}
