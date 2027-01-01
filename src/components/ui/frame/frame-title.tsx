import * as React from "react";
import cn from "@/lib/cn";

interface FrameTitleProps extends React.ComponentProps<"div"> {}

export default function FrameTitle({ className, ...props }: FrameTitleProps) {
  return (
    <div
      className={cn("text-sm font-semibold", className)}
      data-slot="frame-panel-title"
      {...props}
    />
  );
}
