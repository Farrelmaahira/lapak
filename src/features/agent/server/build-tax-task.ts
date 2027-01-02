import year from "@/dummy/year";
import pbjtBill from "@/features/tax/domain/pbjt-bill";
import pphBill from "@/features/tax/domain/pph-bill";
import type { TaxMonth } from "@/features/tax/types";
import ApiError from "@/lib/api/api-error";
import formatMonth from "@/lib/format-month";
import type { TaskAction, TaskDraft } from "../types";

type TaxAction = Extract<TaskAction, { kind: "tax" }>;

export default function buildTaxTask(
  action: TaxAction,
  months: TaxMonth[],
): TaskDraft {
  const month = months.find(({ month }) => month === action.month);
  if (!month)
    throw new ApiError(422, `Belum ada penjualan di bulan ${action.month}`);
  const bill = (action.tax === "pbjt" ? pbjtBill : pphBill)(month, year);
  return {
    title: `Siapkan ${bill.name} ${formatMonth(action.month)}`,
    detail: bill.due
      ? `Sisihkan sebelum ${bill.due}`
      : "Cek tanggal setornya di Bapenda kotamu",
    reason: bill.reason,
    steps: bill.steps,
    amount: bill.amount,
    action,
  };
}
