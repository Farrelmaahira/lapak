import * as React from "react";
import cn from "@/lib/cn";

interface CardDescriptionProps extends React.ComponentProps<"div"> {}

export default function CardDescription({ className, ...props }: CardDescriptionProps) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-[0.9375rem] text-muted-foreground", className)}
      {...props}
    />
  );
}
