"use client";

import * as React from "react";
import CommandSeparator from "@/components/ui/command/command-separator";

interface FacetedSeparatorProps extends React.ComponentProps<typeof CommandSeparator> {}

export default function FacetedSeparator({ ...props }: FacetedSeparatorProps) {
  return (
    <CommandSeparator
      data-slot="faceted-separator"
      aria-hidden="true"
      className="mx-0 my-0.5 w-full"
      {...props}
    />
  );
}
