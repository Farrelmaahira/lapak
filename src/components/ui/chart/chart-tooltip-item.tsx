import * as React from "react";
import cn from "@/lib/cn";
import ChartTooltipIndicator from "./chart-tooltip-indicator";
import type { ChartTooltipItemData } from "./chart-tooltip-types";
import getPayloadConfigFromPayload from "./get-payload-config-from-payload";
import useChart from "./use-chart";

interface ChartTooltipItemProps {
  item: ChartTooltipItemData;
  indicator: "line" | "dot" | "dashed";
  hideIndicator: boolean;
  nameKey?: string;
  color?: string;
  nestedLabel?: React.ReactNode;
}

export default function ChartTooltipItem({
  item,
  indicator,
  hideIndicator,
  nameKey,
  color,
  nestedLabel,
}: ChartTooltipItemProps) {
  const { config } = useChart();
  const key = `${nameKey ?? item.name ?? item.dataKey ?? "value"}`;
  const itemConfig = getPayloadConfigFromPayload(config, item, key);
  const Icon = itemConfig?.icon;

  return (
    <>
      {Icon && <Icon />}
      {!Icon && !hideIndicator && (
        <ChartTooltipIndicator
          indicator={indicator}
          color={color ?? item.payload?.fill ?? item.color}
          nestLabel={!!nestedLabel}
        />
      )}
      <div
        className={cn(
          "flex flex-1 justify-between leading-none",
          nestedLabel ? "items-end" : "items-center",
        )}
      >
        <div className="grid gap-1.5">
          {nestedLabel}
          <span className="text-muted-foreground">{itemConfig?.label ?? item.name}</span>
        </div>
        {item.value != null && (
          <span className="font-mono font-medium text-foreground tabular-nums">
            {typeof item.value === "number" ? item.value.toLocaleString() : String(item.value)}
          </span>
        )}
      </div>
    </>
  );
}
