import { PPH_FREE_LIMIT } from "../constants";
import pbjt from "./pbjt";
import pphFinal from "./pph-final";

const MONTHS_PER = { hari: 1 / 30, bulan: 1, tahun: 12 };

export type Period = keyof typeof MONTHS_PER;

interface SimulationRule {
  rate: number;
  freeLimit?: number;
}

export default function simulateTax(
  omzet: number,
  per: Period,
  rule: SimulationRule,
) {
  const yearly = Math.round((omzet * 12) / MONTHS_PER[per]);
  const monthly = Math.round(yearly / 12);
  const { taxable, amount } = pphFinal(0, yearly);
  return {
    yearly,
    monthly,
    taxable,
    pphFinal: amount,
    firstDueMonth:
      yearly > PPH_FREE_LIMIT
        ? Math.floor((PPH_FREE_LIMIT * 12) / yearly)
        : null,
    pbjtMonthly: pbjt({ omzet: monthly, omzetPbjt: monthly, ...rule }).amount,
  };
}
