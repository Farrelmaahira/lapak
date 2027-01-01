import * as React from "react";
import cn from "@/lib/cn";

interface ItemActionsProps extends React.ComponentProps<"div"> {}

export default function ItemActions({ className, ...props }: ItemActionsProps) {
  return (
    <div data-slot="item-actions" className={cn("flex items-center gap-2", className)} {...props} />
  );
}
