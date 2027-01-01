import type * as React from "react";
import type * as RechartsPrimitive from "recharts";
import type { TooltipValueType } from "recharts";

type TooltipNameType = number | string;

export type ChartTooltipContentProps = React.ComponentProps<typeof RechartsPrimitive.Tooltip> &
  React.ComponentProps<"div"> & {
    hideLabel?: boolean;
    hideIndicator?: boolean;
    indicator?: "line" | "dot" | "dashed";
    nameKey?: string;
    labelKey?: string;
  } & Omit<
    RechartsPrimitive.DefaultTooltipContentProps<TooltipValueType, TooltipNameType>,
    "accessibilityLayer"
  >;

export type ChartTooltipItemData = NonNullable<ChartTooltipContentProps["payload"]>[number];
