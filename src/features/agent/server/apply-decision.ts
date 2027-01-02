import type { Product } from "@/features/products/schema";
import markDuplicate from "@/features/sales/server/mark-duplicate";
import ApiError from "@/lib/api/api-error";
import formatRupiah from "@/lib/format";
import type { TaskDecision } from "../schema";
import type { AgentTask, Decision } from "../types";

type Outcome = Pick<Decision, "kind" | "note" | "amount">;

export default function applyDecision(
  { action, amount, detail }: AgentTask,
  decision: TaskDecision,
  product?: Product,
): Outcome {
  const proposed = amount === undefined ? detail : formatRupiah(amount);

  if (decision.kind === "rejected")
    return { kind: "rejected", amount, note: decision.reason || proposed };

  if (decision.kind === "changed") {
    if (amount === undefined)
      throw new ApiError(422, "Tugas ini tidak punya nominal");
    const chosen = formatRupiah(decision.amount);
    return {
      kind: "changed",
      amount: decision.amount,
      note: `Dari ${proposed} jadi ${chosen}. ${decision.reason}`,
    };
  }

  if (action?.kind === "pbjtStatus") {
    if (!product) throw new ApiError(404, "Dagangan ini sudah tidak ada");
    product.isPbjt =
      decision.kind === "pbjtStatus" ? decision.isPbjt : action.isPbjt;
    if (product.isPbjt === action.isPbjt)
      return { kind: "approved", note: proposed };
    const chosen = product.isPbjt ? "kena PBJT" : "tidak kena PBJT";
    return { kind: "changed", note: `Dipilih ${chosen}` };
  }

  if (decision.kind === "pbjtStatus")
    throw new ApiError(422, "Tugas ini bukan soal status PBJT");
  if (decision.amount !== undefined && decision.amount !== amount)
    throw new ApiError(409, "Nominalnya sudah berubah, cek lagi di Beranda");
  if (action?.kind === "duplicate") markDuplicate(action.saleId);
  return { kind: "approved", amount, note: proposed };
}
