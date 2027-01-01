import * as React from "react";
import cn from "@/lib/cn";

interface MarkerIconProps extends React.ComponentProps<"span"> {}

export default function MarkerIcon({ className, ...props }: MarkerIconProps) {
  return (
    <span
      data-slot="marker-icon"
      aria-hidden="true"
      className={cn("size-4 shrink-0 [&_svg:not([class*='size-'])]:size-4", className)}
      {...props}
    />
  );
}
