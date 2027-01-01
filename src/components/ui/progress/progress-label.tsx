"use client";

import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import cn from "@/lib/cn";

interface ProgressLabelProps extends ProgressPrimitive.Label.Props {}

export default function ProgressLabel({ className, ...props }: ProgressLabelProps) {
  return (
    <ProgressPrimitive.Label
      className={cn("text-sm font-medium", className)}
      data-slot="progress-label"
      {...props}
    />
  );
}
