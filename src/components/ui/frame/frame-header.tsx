import * as React from "react";
import cn from "@/lib/cn";

interface FrameHeaderProps extends React.ComponentProps<"header"> {}

export default function FrameHeader({ className, ...props }: FrameHeaderProps) {
  return (
    <header
      className={cn("flex flex-col px-5 py-4", className)}
      data-slot="frame-panel-header"
      {...props}
    />
  );
}
