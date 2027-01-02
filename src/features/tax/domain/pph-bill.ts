import formatRupiah from "@/lib/format";
import formatLongDate from "@/lib/format-long-date";
import formatMonth from "@/lib/format-month";
import { MONTHS } from "@/lib/months";
import { PPH_FREE_LIMIT, PPH_RATE } from "../constants";
import type { TaxBill, TaxMonth } from "../types";

export default function pphBill(month: TaxMonth, year: number): TaxBill {
  const { omzet, omzetBefore, taxable, pphFinal } = month;
  const name = formatMonth(month.month);
  const isCrossing = omzetBefore < PPH_FREE_LIMIT;
  let reason = `Batas bebas Rp 500 juta sudah lewat sebelum ${name}, jadi semua omzet bulan ini dihitung.`;
  if (isCrossing) {
    reason = `Omzet setahun sampai Rp 500 juta bebas PPh Final. ${name} ini omzetmu lewat, jadi yang dihitung cuma kelebihannya.`;
  }
  if (taxable === 0) {
    reason = `Omzet setahun sampai Rp 500 juta bebas PPh Final. Sampai ${name} omzetmu belum lewat.`;
  }
  return {
    name: "PPh Final",
    period: `${name} ${year}`,
    amount: pphFinal,
    due: formatLongDate(
      new Date(Date.UTC(year, MONTHS.indexOf(month.month) + 1, 15)),
    ),
    reason,
    steps: [
      {
        label: `Omzet Januari sampai ${name}`,
        value: formatRupiah(omzetBefore + omzet),
      },
      isCrossing
        ? { label: "Bagian bebas pajak", value: formatRupiah(PPH_FREE_LIMIT) }
        : {
            label: "Sudah dihitung sebelumnya",
            value: formatRupiah(omzetBefore),
          },
      { label: "Kelebihannya", value: formatRupiah(taxable) },
      { label: "Dikali tarif", value: `${PPH_RATE.toLocaleString("id-ID")}%` },
      { label: "PPh Final", value: formatRupiah(pphFinal), strong: true },
    ],
  };
}
