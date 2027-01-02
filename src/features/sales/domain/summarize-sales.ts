import type { ChartDatum } from "@/components/charts/chart-types";
import sumBy from "@/lib/sum-by";
import type { DailySale, SalesSummary } from "../types";

interface SummarizeSalesInput {
  days: DailySale[];
  monthly: ChartDatum[];
  todayCount: number;
}

export default function summarizeSales(
  input: SummarizeSalesInput,
): SalesSummary {
  const { days, monthly, todayCount } = input;
  return {
    today: days.at(-1)?.total ?? 0,
    todayCount,
    thisMonth: Number(monthly.at(-1)?.current ?? 0),
    lastMonth: Number(monthly.at(-2)?.current ?? 0),
    thisYear: sumBy(monthly, ({ current }) => Number(current)),
  };
}
