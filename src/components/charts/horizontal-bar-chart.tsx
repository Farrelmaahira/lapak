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

const ROW_HEIGHT = 64;

interface HorizontalBarChartProps {
  data: ChartDatum[];
  series: ChartSeries[];
}

export default function HorizontalBarChart({ data, series }: HorizontalBarChartProps) {
  const { axisProps, labelWidth } = useChartLayout();
  return (
    <ChartContainer
      config={buildChartConfig(series)}
      className="aspect-auto w-full"
      style={{ height: Math.max(240, data.length * ROW_HEIGHT + 48) }}
    >
      <BarChart data={data} margin={chartMargin} layout="vertical" barGap={6}>
        <CartesianGrid {...gridProps} vertical horizontal={false} />
        <XAxis
          type="number"
          interval="equidistantPreserveStart"
          {...axisProps}
          height={X_AXIS_HEIGHT}
          tickFormatter={formatCompact}
        />
        <YAxis type="category" dataKey="label" {...axisProps} width={labelWidth} />
        <ChartTooltip content={<ChartTooltipContent formatter={renderRupiahRow} />} />
        <ChartLegend content={<ChartLegendContent className="pt-0 pb-3" />} position="top" />
        {series.map(({ key, label }) => (
          <Bar
            key={key}
            dataKey={key}
            name={label}
            fill={`var(--color-${key})`}
            {...pillBar}
            barSize={16}
          />
        ))}
      </BarChart>
    </ChartContainer>
  );
}
