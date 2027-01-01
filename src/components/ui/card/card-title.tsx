import * as React from "react";
import cn from "@/lib/cn";

interface CardTitleProps extends React.ComponentProps<"div"> {}

export default function CardTitle({ className, ...props }: CardTitleProps) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "text-lg leading-snug font-medium group-data-[size=sm]/card:text-base",
        className,
      )}
      {...props}
    />
  );
}
