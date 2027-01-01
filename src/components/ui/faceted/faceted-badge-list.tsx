"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface FacetedBadgeListProps extends React.ComponentProps<"div"> {}

export default function FacetedBadgeList({ className, ...props }: FacetedBadgeListProps) {
  return (
    <div
      data-slot="faceted-badge-list"
      className={cn("flex w-max max-w-full flex-wrap items-center gap-1", className)}
      {...props}
    />
  );
}
