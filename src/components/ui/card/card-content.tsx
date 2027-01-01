import * as React from "react";
import cn from "@/lib/cn";

interface CardContentProps extends React.ComponentProps<"div"> {}

export default function CardContent({ className, ...props }: CardContentProps) {
  return (
    <div data-slot="card-content" className={cn("px-(--card-spacing)", className)} {...props} />
  );
}
