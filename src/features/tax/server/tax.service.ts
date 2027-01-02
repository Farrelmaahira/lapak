import monthlySales from "@/dummy/sales-monthly";
import deposits from "@/dummy/tax-deposits";
import year from "@/dummy/year";
import sumBy from "@/lib/sum-by";
import { PPH_FREE_LIMIT } from "../constants";
import accumulateOmzet from "../domain/accumulate-omzet";
import pbjtBill from "../domain/pbjt-bill";
import pphBill from "../domain/pph-bill";
import type { TaxData, TaxMonth } from "../types";
import getTaxMonths from "./tax-months.service";

export default async function getTax(months?: TaxMonth[]): Promise<TaxData> {
  months ??= await getTaxMonths();
  const current = months[months.length - 1];
  return {
    pphFinal: pphBill(current, year),
    pbjt: pbjtBill(current, year),
    omzet: {
      year,
      current: sumBy(months, ({ omzet }) => omzet),
      previous: sumBy(monthlySales, ({ previous }) => Number(previous)),
    },
    cumulative: accumulateOmzet(months, PPH_FREE_LIMIT),
    deposits,
  };
}
