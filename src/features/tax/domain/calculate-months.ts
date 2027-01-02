import sumBy from "@/lib/sum-by";
import type { MonthSales, TaxMonth } from "../types";
import pbjt from "./pbjt";
import pphFinal from "./pph-final";

interface PbjtRule {
  rate: number;
  freeLimit?: number;
}

export default function calculateMonths(
  sales: MonthSales[],
  rule: PbjtRule,
): TaxMonth[] {
  return sales.map((month, index) => {
    const omzetBefore = sumBy(sales.slice(0, index), ({ omzet }) => omzet);
    const pph = pphFinal(omzetBefore, month.omzet);
    const regional = pbjt({ ...month, ...rule });
    return {
      ...month,
      omzetBefore,
      taxable: pph.taxable,
      pphFinal: pph.amount,
      pbjt: regional.amount,
      pbjtRate: rule.rate,
      isPbjtFree: regional.isFree,
      needsPbjtCheck: regional.amount > 0 && rule.freeLimit === undefined,
    };
  });
}
