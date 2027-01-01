import * as React from "react";
import cn from "@/lib/cn";

interface ItemHeaderProps extends React.ComponentProps<"div"> {}

export default function ItemHeader({ className, ...props }: ItemHeaderProps) {
  return (
    <div
      data-slot="item-header"
      className={cn("flex basis-full items-center justify-between gap-2", className)}
      {...props}
    />
  );
}
