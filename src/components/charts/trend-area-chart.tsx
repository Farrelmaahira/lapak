"use client";

import { Area, AreaChart, CartesianGrid, ReferenceArea, XAxis, YAxis } from "recharts";
import ChartContainer from "@/components/ui/chart/chart-container";
import ChartLegend from "@/components/ui/chart/chart-legend";
import ChartLegendContent from "@/components/ui/chart/chart-legend-content";
import ChartTooltip from "@/components/ui/chart/chart-tooltip";
import ChartTooltipContent from "@/components/ui/chart/chart-tooltip-content";
import formatCompact from "@/lib/format-compact";
import buildChartConfig from "./build-chart-config";
import { chartMargin, gridProps, X_AXIS_HEIGHT } from "./chart-props";
import type { ChartDatum, ChartSeries } from "./chart-types";
import FadeDef from "./fade-def";
import renderRupiahRow from "./render-rupiah-row";
import useChartLayout from "./use-chart-layout";

interface TrendAreaChartProps {
  data: ChartDatum[];
  series: ChartSeries[];
  shaded?: { from: string; to: string }[];
}

export default function TrendAreaChart({ data, series, shaded = [] }: TrendAreaChartProps) {
  const { axisProps } = useChartLayout();
  return (
    <ChartContainer
      config={buildChartConfig(series)}
      className="aspect-auto h-[240px] sm:h-[280px] w-full"
    >
      <AreaChart data={data} margin={chartMargin}>
        <defs>
          {series.map(({ key }) => (
            <FadeDef key={key} id={`fade-${key}`} color={`var(--color-${key})`} />
          ))}
        </defs>
        <CartesianGrid {...gridProps} />
        {shaded.map(({ from, to }) => (
          <ReferenceArea key={from} x1={from} x2={to} fill="var(--border)" />
        ))}
        <XAxis
          dataKey="label"
          {...axisProps}
          height={X_AXIS_HEIGHT}
          interval="equidistantPreserveStart"
          minTickGap={32}
        />
        <YAxis {...axisProps} width="auto" tickFormatter={formatCompact} />
        <ChartTooltip content={<ChartTooltipContent formatter={renderRupiahRow} />} />
        <ChartLegend content={<ChartLegendContent className="pt-0 pb-3" />} position="top" />
        {series.map(({ key, label }) => (
          <Area
            key={key}
            dataKey={key}
            name={label}
            type="monotone"
            fill={`url(#fade-${key})`}
            stroke={`var(--color-${key})`}
            strokeWidth={2.5}
          />
        ))}
      </AreaChart>
    </ChartContainer>
  );
}
