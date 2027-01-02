import type { ChartDatum } from "@/components/charts/chart-types";
import sumBy from "@/lib/sum-by";
import type { SptMonth } from "../types";

export default function accumulateOmzet(
  months: SptMonth[],
  limit: number,
): ChartDatum[] {
  return months.map(({ month }, index) => ({
    label: month,
    limit,
    omzet: sumBy(months.slice(0, index + 1), ({ omzet }) => omzet),
  }));
}
