import * as React from "react";
import cn from "@/lib/cn";

interface ChartTooltipIndicatorProps {
  indicator: "line" | "dot" | "dashed";
  color?: string;
  nestLabel: boolean;
}

export default function ChartTooltipIndicator({
  indicator,
  color,
  nestLabel,
}: ChartTooltipIndicatorProps) {
  return (
    <div
      className={cn("shrink-0 rounded-[2px] border-(--color-border) bg-(--color-bg)", {
        "h-2.5 w-2.5": indicator === "dot",
        "w-1": indicator === "line",
        "w-0 border-[1.5px] border-dashed bg-transparent": indicator === "dashed",
        "my-0.5": nestLabel && indicator === "dashed",
      })}
      style={{ "--color-bg": color, "--color-border": color } as React.CSSProperties}
    />
  );
}
