"use client";

import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import cn from "@/lib/cn";
import ProgressTrack from "./progress-track";
import ProgressIndicator from "./progress-indicator";

interface ProgressProps extends ProgressPrimitive.Root.Props {}

export default function Progress({ className, children, value, ...props }: ProgressProps) {
  return (
    <ProgressPrimitive.Root
      value={value}
      data-slot="progress"
      className={cn("flex flex-wrap gap-3", className)}
      {...props}
    >
      {children}
      <ProgressTrack>
        <ProgressIndicator />
      </ProgressTrack>
    </ProgressPrimitive.Root>
  );
}
