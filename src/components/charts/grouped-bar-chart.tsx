"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import ChartContainer from "@/components/ui/chart/chart-container";
import ChartLegend from "@/components/ui/chart/chart-legend";
import ChartLegendContent from "@/components/ui/chart/chart-legend-content";
import ChartTooltip from "@/components/ui/chart/chart-tooltip";
import ChartTooltipContent from "@/components/ui/chart/chart-tooltip-content";
import formatCompact from "@/lib/format-compact";
import buildChartConfig from "./build-chart-config";
import { chartMargin, gridProps, pillBar, X_AXIS_HEIGHT } from "./chart-props";
import type { ChartDatum, ChartSeries } from "./chart-types";
import renderRupiahRow from "./render-rupiah-row";
import useChartLayout from "./use-chart-layout";

interface GroupedBarChartProps {
  data: ChartDatum[];
  series: ChartSeries[];
}

export default function GroupedBarChart({ data, series }: GroupedBarChartProps) {
  const { axisProps } = useChartLayout();
  return (
    <ChartContainer
      config={buildChartConfig(series)}
      className="aspect-auto h-[260px] sm:h-[320px] w-full"
    >
      <BarChart data={data} margin={chartMargin} barGap={4} barCategoryGap="20%">
        <CartesianGrid {...gridProps} />
        <XAxis dataKey="label" {...axisProps} height={X_AXIS_HEIGHT} interval="preserveStartEnd" />
        <YAxis {...axisProps} width="auto" tickFormatter={formatCompact} />
        <ChartTooltip content={<ChartTooltipContent formatter={renderRupiahRow} />} />
        <ChartLegend content={<ChartLegendContent className="pt-0 pb-3" />} position="top" />
        {series.map(({ key, label }) => (
          <Bar key={key} dataKey={key} name={label} fill={`var(--color-${key})`} {...pillBar} />
        ))}
      </BarChart>
    </ChartContainer>
  );
}
