"use client";

import * as React from "react";
import PopoverContent from "@/components/ui/popover/popover-content";
import Command from "@/components/ui/command/command";
import cn from "@/lib/cn";

interface FacetedContentProps
  extends
    React.ComponentProps<typeof PopoverContent>,
    Pick<React.ComponentProps<typeof Command>, "shouldFilter" | "filter" | "loop"> {}

export default function FacetedContent({
  className,
  children,
  shouldFilter,
  filter,
  loop,
  ...props
}: FacetedContentProps) {
  return (
    <PopoverContent
      data-slot="faceted-content"
      align="start"
      className={cn("w-50 origin-(--transform-origin) p-0", className)}
      {...props}
    >
      <Command shouldFilter={shouldFilter} filter={filter} loop={loop} className="p-0.5">
        {children}
      </Command>
    </PopoverContent>
  );
}
