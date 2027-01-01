import * as React from "react";
import cn from "@/lib/cn";
import type { ChartTooltipContentProps } from "./chart-tooltip-types";
import getPayloadConfigFromPayload from "./get-payload-config-from-payload";
import useChart from "./use-chart";

type ChartTooltipLabelProps = Pick<
  ChartTooltipContentProps,
  "label" | "labelFormatter" | "labelClassName" | "labelKey" | "payload"
>;

export default function ChartTooltipLabel({
  label,
  labelFormatter,
  labelClassName,
  labelKey,
  payload = [],
}: ChartTooltipLabelProps) {
  const { config } = useChart();
  const [item] = payload;
  const key = `${labelKey ?? item?.dataKey ?? item?.name ?? "value"}`;
  const itemConfig = getPayloadConfigFromPayload(config, item, key);
  const value =
    !labelKey && typeof label === "string" ? (config[label]?.label ?? label) : itemConfig?.label;
  const content = labelFormatter ? labelFormatter(value, payload) : value;

  if (!content) return null;
  return <div className={cn("font-medium", labelClassName)}>{content}</div>;
}
