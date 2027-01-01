"use client";

import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import cn from "@/lib/cn";

interface ProgressTrackProps extends ProgressPrimitive.Track.Props {}

export default function ProgressTrack({ className, ...props }: ProgressTrackProps) {
  return (
    <ProgressPrimitive.Track
      className={cn(
        "relative flex h-1 w-full items-center overflow-x-hidden rounded-full bg-muted",
        className,
      )}
      data-slot="progress-track"
      {...props}
    />
  );
}
