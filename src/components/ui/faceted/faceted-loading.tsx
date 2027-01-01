"use client";

import * as React from "react";
import { Command as CommandPrimitive } from "cmdk";
import cn from "@/lib/cn";

interface FacetedLoadingProps extends React.ComponentProps<typeof CommandPrimitive.Loading> {}

export default function FacetedLoading({ className, ...props }: FacetedLoadingProps) {
  return (
    <CommandPrimitive.Loading
      data-slot="faceted-loading"
      className={cn("py-6 text-center text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}
