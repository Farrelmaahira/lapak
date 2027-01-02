import { useState } from "react";
import type { Product } from "@/features/products/schema";
import useApiAction from "@/hooks/use-api-action";
import useZodForm from "@/hooks/use-zod-form";
import api from "@/lib/api-client";
import hitungTotal from "../domain/hitung-total";
import { saleInputSchema } from "../schema";

/** Isi keranjang dan penyimpanannya. Cara bayar dibaca dari form saat disimpan. */
export default function useCashier(products: Product[]) {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const { run, isPending } = useApiAction();

  const lines = products
    .map(({ id, name, price }) => ({ id, name, price, qty: quantities[id] ?? 0 }))
    .filter(({ qty }) => qty > 0);

  const changeQty = (id: string, change: number) =>
    setQuantities((current) => ({ ...current, [id]: (current[id] ?? 0) + change }));

  const { errors, onSubmit } = useZodForm(saleInputSchema.pick({ method: true }), ({ method }) =>
    run(
      async () => {
        const items = lines.map(({ id, qty }) => ({ productId: id, qty }));
        await api("/sales", { method: "POST", body: { method, items } });
        setQuantities({});
      },
      {
        success: {
          illustration: "dancing",
          title: "Transaksi tersimpan",
          description: "Siap buat pembeli berikutnya.",
        },
        failure: "Transaksi belum tersimpan",
      },
    ),
  );

  return { quantities, lines, total: hitungTotal(lines), errors, isPending, changeQty, onSubmit };
}
