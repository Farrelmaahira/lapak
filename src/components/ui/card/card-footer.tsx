import * as React from "react";
import cn from "@/lib/cn";

interface CardFooterProps extends React.ComponentProps<"div"> {}

export default function CardFooter({ className, ...props }: CardFooterProps) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center rounded-b-3xl border-t bg-muted/40 p-(--card-spacing)",
        className,
      )}
      {...props}
    />
  );
}
