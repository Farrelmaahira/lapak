import monthlySales from "@/dummy/sales-monthly";
import taxBills from "@/dummy/tax-bills";
import deposits from "@/dummy/tax-deposits";
import taxMonths from "@/dummy/tax-months";
import year from "@/dummy/year";
import sumBy from "@/lib/sum-by";
import { PPH_FREE_LIMIT } from "../constants";
import accumulateOmzet from "../domain/accumulate-omzet";
import type { TaxData } from "../types";

export default async function getTax(): Promise<TaxData> {
  return {
    ...taxBills,
    omzet: {
      year,
      current: sumBy(monthlySales, ({ current }) => Number(current)),
      previous: sumBy(monthlySales, ({ previous }) => Number(previous)),
    },
    cumulative: accumulateOmzet(taxMonths, PPH_FREE_LIMIT),
    deposits,
  };
}
