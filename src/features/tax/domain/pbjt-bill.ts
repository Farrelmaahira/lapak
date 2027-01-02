import formatRupiah from "@/lib/format";
import formatMonth from "@/lib/format-month";
import { UNKNOWN_PBJT_LIMIT } from "../constants";
import type { TaxBill, TaxMonth } from "../types";

export default function pbjtBill(month: TaxMonth, year: number): TaxBill {
  const { omzet, omzetPbjt, pbjt, pbjtRate, isPbjtFree, needsPbjtCheck } =
    month;
  const name = formatMonth(month.month);
  let reason = isPbjtFree
    ? "Omzetmu bulan ini masih di bawah batas bebas PBJT kotamu."
    : "PBJT dihitung dari makanan dan minuman yang kamu tandai kena PBJT. Dagangan lain tidak ikut.";
  if (needsPbjtCheck) reason += ` ${UNKNOWN_PBJT_LIMIT}`;
  return {
    name: "PBJT",
    period: `${name} ${year}`,
    amount: pbjt,
    reason,
    steps: [
      { label: `Omzet ${name}`, value: formatRupiah(omzet) },
      { label: "Tidak kena PBJT", value: formatRupiah(omzet - omzetPbjt) },
      { label: "Kena PBJT", value: formatRupiah(omzetPbjt) },
      {
        label: "Dikali tarif daerah",
        value: isPbjtFree ? "Bebas" : `${pbjtRate.toLocaleString("id-ID")}%`,
      },
      { label: "PBJT", value: formatRupiah(pbjt), strong: true },
    ],
  };
}
