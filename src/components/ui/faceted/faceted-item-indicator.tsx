"use client";

import * as React from "react";
import { IconCheck } from "@tabler/icons-react";
import cn from "@/lib/cn";

interface FacetedItemIndicatorProps extends React.ComponentProps<"span"> {}

export default function FacetedItemIndicator({
  className,
  children,
  ...props
}: FacetedItemIndicatorProps) {
  return (
    <span
      data-slot="faceted-item-indicator"
      className={cn("ml-auto grid place-items-center *:col-start-1 *:row-start-1", className)}
      {...props}
    >
      {children != null && (
        <span className="font-mono text-xs group-data-checked/command-item:invisible">
          {children}
        </span>
      )}
      <IconCheck className="invisible group-data-checked/command-item:visible" />
    </span>
  );
}
