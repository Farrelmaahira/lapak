import getProducts from "@/features/products/server/products.service";
import getSales from "@/features/sales/server/sales.service";
import formatRupiah from "@/lib/format";
import findDecision from "../domain/find-decision";
import findDuplicates from "../domain/find-duplicates";
import type { TaskAction, TaskDraft } from "../types";
import getDecisions from "./decisions.service";
import findWrongFlags from "./find-wrong-flags";

type Correction = TaskDraft & { action: TaskAction };

export default async function findCorrections(
  signal?: AbortSignal,
): Promise<Correction[]> {
  const [products, { recent }, decisions] = await Promise.all([
    getProducts(),
    getSales(),
    getDecisions(),
  ]);
  const duplicates = findDuplicates(recent).map(([sale, copy]): Correction => ({
    title: "Gabungkan 2 transaksi dobel",
    detail: `${sale.items}, ${formatRupiah(sale.total)} (${sale.id} dan ${copy.id})`,
    reason: `Isi, total, dan cara bayarnya sama persis, dan waktunya berdekatan. Kalau kamu setuju, ${copy.id} tidak dihitung lagi, tapi catatannya tetap ada.`,
    action: { kind: "duplicate", saleId: copy.id },
  }));
  const wrongFlags = (await findWrongFlags(products, signal)).map(
    ({ id, name, isPbjt }): Correction => ({
      title: `Tandai ${name} ${isPbjt ? "tidak kena" : "kena"} PBJT`,
      detail: isPbjt
        ? "Dari kena jadi tidak kena PBJT"
        : "Dari tidak kena jadi kena PBJT",
      reason: isPbjt
        ? "Kelihatannya ini bukan makanan atau minuman siap santap, jadi tidak kena PBJT (pajak makan dan minum)."
        : "Kelihatannya ini makanan atau minuman siap santap, jadi kena PBJT (pajak makan dan minum).",
      action: { kind: "pbjtStatus", productId: id, isPbjt: !isPbjt },
    }),
  );
  return [...duplicates, ...wrongFlags].filter(({ action }) => {
    const decision = findDecision(decisions, action);
    return !decision || decision.kind === "approved";
  });
}
