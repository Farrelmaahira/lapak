"use client";

import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import cn from "@/lib/cn";

interface ProgressIndicatorProps extends ProgressPrimitive.Indicator.Props {}

export default function ProgressIndicator({ className, ...props }: ProgressIndicatorProps) {
  return (
    <ProgressPrimitive.Indicator
      data-slot="progress-indicator"
      className={cn("h-full bg-primary transition-all", className)}
      {...props}
    />
  );
}
