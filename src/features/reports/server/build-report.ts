import year from "@/dummy/year";
import getSales from "@/features/sales/server/sales.service";
import getSptDraft from "@/features/tax/server/spt.service";
import ApiError from "@/lib/api/api-error";
import formatRupiah from "@/lib/format";
import formatMonth from "@/lib/format-month";
import { MONTHS, type Month } from "@/lib/months";
import sumBy from "@/lib/sum-by";
import type { FinanceReport } from "../types";

const change = new Intl.NumberFormat("id-ID", {
  style: "percent",
  maximumFractionDigits: 1,
  signDisplay: "always",
});

export default async function buildReport(
  from: Month,
  to: Month,
): Promise<FinanceReport> {
  const range = [MONTHS.indexOf(from), MONTHS.indexOf(to) + 1];
  const [sales, draft] = await Promise.all([getSales(), getSptDraft()]);
  const months = draft.months.slice(...range);
  if (months.length === 0)
    throw new ApiError(422, "Tidak ada data di rentang bulan itu");

  const omzet = sumBy(months, (month) => month.omzet);
  const previous = sumBy(sales.monthly.slice(...range), (month) =>
    Number(month.previous),
  );
  const pphFinal = sumBy(months, (month) => month.pphFinal);
  const methods = sales.methods.slice(...range);
  const paidBy = (key: string) =>
    formatRupiah(sumBy(methods, (month) => Number(month[key])));
  const period =
    from === to
      ? formatMonth(from)
      : `${formatMonth(from)} sampai ${formatMonth(to)}`;
  return {
    title: `Laporan ${period} ${year}`,
    items: [
      { label: "Omzet", value: formatRupiah(omzet) },
      {
        label: `Dibanding ${year - 1}`,
        value: previous ? change.format(omzet / previous - 1) : "-",
      },
      { label: "Lewat QRIS", value: paidBy("qris") },
      { label: "Lewat tunai", value: paidBy("tunai") },
      { label: "Lewat transfer", value: paidBy("transfer") },
      { label: "PPh Final", value: formatRupiah(pphFinal) },
      {
        label: "Omzet setelah PPh Final",
        value: formatRupiah(omzet - pphFinal),
        strong: true,
      },
      {
        label: "Titipan PBJT",
        value: formatRupiah(sumBy(months, ({ pbjt }) => pbjt)),
      },
    ],
    months,
    note: "Ini belum laba. Data pengeluaran dan modal belum ada, jadi untung ruginya belum bisa dihitung.",
  };
}
