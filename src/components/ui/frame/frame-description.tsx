import * as React from "react";
import cn from "@/lib/cn";

interface FrameDescriptionProps extends React.ComponentProps<"div"> {}

export default function FrameDescription({ className, ...props }: FrameDescriptionProps) {
  return (
    <div
      className={cn("text-muted-foreground text-sm", className)}
      data-slot="frame-panel-description"
      {...props}
    />
  );
}
