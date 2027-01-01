"use client";

import {
  Area,
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  XAxis,
  YAxis,
} from "recharts";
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

interface StackedAreaChartProps {
  data: ChartDatum[];
  series: ChartSeries[];
  total: ChartSeries;
}

export default function StackedAreaChart({
  data,
  series,
  total,
}: StackedAreaChartProps) {
  const { axisProps } = useChartLayout();
  const config = buildChartConfig([...series, total]);
  return (
    <ChartContainer
      config={config}
      className="aspect-auto h-[260px] sm:h-[320px] w-full"
    >
      <ComposedChart data={data} margin={chartMargin}>
        <CartesianGrid {...gridProps} />
        <XAxis
          dataKey="label"
          {...axisProps}
          height={X_AXIS_HEIGHT}
          interval="preserveStartEnd"
        />
        <YAxis {...axisProps} width="auto" tickFormatter={formatCompact} />
        <ChartTooltip
          content={<ChartTooltipContent formatter={renderRupiahRow} />}
        />
        <ChartLegend
          content={<ChartLegendContent className="pt-0 pb-3" />}
          position="top"
        />
        {series.map(({ key, label }) => {
          const shared = {
            dataKey: key,
            name: label,
            stackId: "stack",
            fill: `var(--color-${key})`,
          };
          return data.length === 1 ? (
            <Bar key={key} {...shared} barSize={pillBar.maxBarSize * 2} />
          ) : (
            <Area
              key={key}
              {...shared}
              type="monotone"
              fillOpacity={0.35}
              stroke={`var(--color-${key})`}
              strokeWidth={2}
            />
          );
        })}
        <Line
          dataKey={total.key}
          name={total.label}
          type="monotone"
          stroke={`var(--color-${total.key})`}
          strokeWidth={3}
          dot={false}
        />
      </ComposedChart>
    </ChartContainer>
  );
}
