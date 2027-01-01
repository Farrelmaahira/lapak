import * as React from "react";
import cn from "@/lib/cn";

interface ItemFooterProps extends React.ComponentProps<"div"> {}

export default function ItemFooter({ className, ...props }: ItemFooterProps) {
  return (
    <div
      data-slot="item-footer"
      className={cn("flex basis-full items-center justify-between gap-2", className)}
      {...props}
    />
  );
}
