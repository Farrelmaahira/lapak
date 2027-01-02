import countSale from "./count-sale";
import ApiError from "@/lib/api/api-error";
import store from "@/lib/dummy-store";

export default function markDuplicate(saleId: string) {
  const sale = store.sales.recent.find(({ id }) => id === saleId);
  if (!sale || sale.isDuplicate)
    throw new ApiError(404, "Transaksi ini sudah tidak ada");
  sale.isDuplicate = true;
  countSale(store, sale, -1);
}
