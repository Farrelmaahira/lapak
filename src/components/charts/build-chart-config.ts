import type { ChartConfig } from "@/components/ui/chart/chart-types";
import type { ChartSeries } from "./chart-types";

export default function buildChartConfig(series: ChartSeries[]): ChartConfig {
  return Object.fromEntries(
    series.map(({ key, label, color }) => [key, { label, color }]),
  );
}
