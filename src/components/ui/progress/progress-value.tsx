"use client";

import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import cn from "@/lib/cn";

interface ProgressValueProps extends ProgressPrimitive.Value.Props {}

export default function ProgressValue({ className, ...props }: ProgressValueProps) {
  return (
    <ProgressPrimitive.Value
      className={cn("ml-auto text-sm text-muted-foreground tabular-nums", className)}
      data-slot="progress-value"
      {...props}
    />
  );
}
