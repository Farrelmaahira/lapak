import * as React from "react";
import cn from "@/lib/cn";

interface CardActionProps extends React.ComponentProps<"div"> {}

export default function CardAction({ className, ...props }: CardActionProps) {
  return (
    <div
      data-slot="card-action"
      className={cn("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className)}
      {...props}
    />
  );
}
