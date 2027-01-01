"use client";

import cn from "@/lib/cn";
import ChartTooltipItem from "./chart-tooltip-item";
import ChartTooltipLabel from "./chart-tooltip-label";
import type { ChartTooltipContentProps } from "./chart-tooltip-types";

export default function ChartTooltipContent({
  active,
  payload,
  className,
  indicator = "dot",
  hideLabel = false,
  hideIndicator = false,
  formatter,
  color,
  nameKey,
  ...labelProps
}: ChartTooltipContentProps) {
  if (!active || !payload?.length) return null;

  const nestLabel = payload.length === 1 && indicator !== "dot";
  const tooltipLabel = hideLabel ? null : (
    <ChartTooltipLabel
      label={labelProps.label}
      labelFormatter={labelProps.labelFormatter}
      labelClassName={labelProps.labelClassName}
      labelKey={labelProps.labelKey}
      payload={payload}
    />
  );

  return (
    <div
      className={cn(
        "grid min-w-36 items-start gap-2 rounded-2xl border border-border bg-popover px-3.5 py-2.5 text-sm",
        className,
      )}
    >
      {!nestLabel && tooltipLabel}
      <div className="grid gap-1.5">
        {payload
          .filter((item) => item.type !== "none")
          .map((item, index) => (
            <div
              key={index}
              className={cn(
                "flex w-full flex-wrap items-stretch gap-2 [&>svg]:h-2.5 [&>svg]:w-2.5 [&>svg]:text-muted-foreground",
                indicator === "dot" && "items-center",
              )}
            >
              {formatter && item.value !== undefined && item.name ? (
                formatter(item.value, item.name, item, index, item.payload)
              ) : (
                <ChartTooltipItem
                  item={item}
                  indicator={indicator}
                  hideIndicator={hideIndicator}
                  nameKey={nameKey}
                  color={color}
                  nestedLabel={nestLabel ? tooltipLabel : undefined}
                />
              )}
            </div>
          ))}
      </div>
    </div>
  );
}
