import * as React from "react";
import cn from "@/lib/cn";

interface ItemTitleProps extends React.ComponentProps<"div"> {}

export default function ItemTitle({ className, ...props }: ItemTitleProps) {
  return (
    <div
      data-slot="item-title"
      className={cn(
        "line-clamp-1 flex w-fit items-center gap-2 text-sm leading-snug font-medium underline-offset-4",
        className,
      )}
      {...props}
    />
  );
}
