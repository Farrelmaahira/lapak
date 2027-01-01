"use client";

import { PolarAngleAxis, RadialBar, RadialBarChart } from "recharts";
import ChartContainer from "@/components/ui/chart/chart-container";
import buildChartConfig from "./build-chart-config";
import { chartMargin } from "./chart-props";
import type { ChartSeries } from "./chart-types";
import ReadingList from "./reading-list";

export interface GaugeReading extends ChartSeries {
  value: number;
  display: string;
}

interface GaugeChartProps {
  readings: GaugeReading[];
  center: string;
}

export default function GaugeChart({ readings, center }: GaugeChartProps) {
  const data = readings.map(({ key, value }) => ({
    key,
    value: Math.min(100, value),
    fill: `var(--color-${key})`,
  }));
  return (
    <>
      <div className="relative mx-auto my-auto w-full max-w-2xl">
        <ChartContainer config={buildChartConfig(readings)} className="aspect-[2/1] w-full">
          <RadialBarChart
            data={data}
            cy="100%"
            innerRadius="120%"
            outerRadius="200%"
            barCategoryGap="12%"
            margin={chartMargin}
            startAngle={180}
            endAngle={0}
          >
            <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
            <RadialBar dataKey="value" cornerRadius={999} background={{ fill: "var(--border)" }} />
          </RadialBarChart>
        </ChartContainer>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center">
          <span className="text-4xl font-semibold tabular-nums sm:text-5xl">{center}</span>
        </div>
      </div>
      <ReadingList readings={readings.toReversed()} />
    </>
  );
}
