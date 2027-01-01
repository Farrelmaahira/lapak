"use client";

import * as React from "react";
import PopoverTrigger from "@/components/ui/popover/popover-trigger";
import cn from "@/lib/cn";

interface FacetedTriggerProps extends React.ComponentProps<typeof PopoverTrigger> {}

export default function FacetedTrigger({ className, ...props }: FacetedTriggerProps) {
  return (
    <PopoverTrigger
      data-slot="faceted-trigger"
      className={cn(
        "justify-between text-left has-[>[data-slot=faceted-value]]:transition-[color,background-color,border-color,box-shadow] has-[>[data-slot=faceted-value]>[data-slot=faceted-badge-list]]:pl-1",
        className,
      )}
      {...props}
    />
  );
}
