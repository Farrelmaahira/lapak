import type { Product } from "@/features/products/schema";
import type { SalesRecords } from "@/features/sales/types";
import countSale from "@/features/sales/server/count-sale";

interface SeedStore {
  products: Product[];
  sales: SalesRecords;
}

export default function addMistakes<Store extends SeedStore>(
  store: Store,
): Store {
  const { products, sales } = store;
  const index = sales.recent.findIndex(({ id }) => id === "TRX-1245");
  const copy = {
    ...sales.recent[index],
    id: "TRX-1246",
    time: "2026-12-31T19:59:00+07:00",
  };
  sales.recent.splice(index, 0, copy);
  countSale(store, copy, 1);

  for (const product of products)
    if (product.name === "Es Teh Leci") product.isPbjt = false;
  return store;
}
