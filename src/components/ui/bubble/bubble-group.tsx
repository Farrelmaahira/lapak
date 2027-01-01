import * as React from "react";
import cn from "@/lib/cn";

interface BubbleGroupProps extends React.ComponentProps<"div"> {}

export default function BubbleGroup({ className, ...props }: BubbleGroupProps) {
  return (
    <div
      data-slot="bubble-group"
      className={cn("flex min-w-0 flex-col gap-2", className)}
      {...props}
    />
  );
}
