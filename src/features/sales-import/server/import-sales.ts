import getProducts from "@/features/products/server/products.service";
import createProduct from "@/features/products/server/create-product";
import type { Sale } from "@/features/sales/schema";
import countSale from "@/features/sales/server/count-sale";
import ApiError from "@/lib/api/api-error";
import store from "@/lib/dummy-store";
import sumBy from "@/lib/sum-by";
import productKey from "../domain/product-key";
import type { ImportInput } from "../schema";
import type { ImportResult } from "../types";

/** Transaksi yang sudah pernah masuk dilewati, jadi file yang sama aman diimpor ulang. */
export default async function importSales({ sales, newProducts }: ImportInput): Promise<ImportResult> {
  const savedIds = new Set(store.sales.recent.map(({ id }) => id));
  const fresh = new Map(
    sales
      .map((sale) => [`IMPOR-${sale.date}-${sale.receipt}`, sale] as const)
      .filter(([id]) => !savedIds.has(id)),
  );

  const existing = new Set((await getProducts()).map(({ name }) => productKey(name)));
  const added = new Map(
    newProducts
      .map((product) => [productKey(product.name), product] as const)
      .filter(([key]) => !existing.has(key)),
  );
  // Diperiksa sebelum ada yang disimpan, supaya tidak tersimpan setengah.
  for (const { receipt, lines } of fresh.values())
    for (const { name } of lines)
      if (!existing.has(productKey(name)) && !added.has(productKey(name)))
        throw new ApiError(422, `Menu "${name}" di transaksi ${receipt} tidak ada di daftar`);
  for (const product of added.values()) await createProduct(product);

  const products = new Map((await getProducts()).map((product) => [productKey(product.name), product]));
  for (const [id, { date, time, method, lines }] of fresh) {
    const items = lines.map((line) => ({ ...line, product: products.get(productKey(line.name))! }));
    const sale: Sale = {
      id,
      // shortcut: semua jam dianggap WIB. Simpan zona waktu usaha kalau dipakai di luar Jawa dan Sumatra.
      time: `${date}T${time ?? "00:00"}:00+07:00`,
      items: items.map(({ qty, product }) => `${qty} ${product.name}`).join(", "),
      method,
      total: sumBy(lines, ({ total }) => total),
      isPbjt: items.some(({ product }) => product.isPbjt),
      isDateOnly: time === null,
      lines: items.map(({ product, total }) => ({ productId: product.id, total })),
    };
    store.sales.recent.push(sale);
    countSale(store, sale, 1);
  }
  store.sales.recent.sort((a, b) => Date.parse(b.time) - Date.parse(a.time));
  return { saved: fresh.size, skipped: sales.length - fresh.size };
}
