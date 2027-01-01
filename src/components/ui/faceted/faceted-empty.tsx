"use client";

import * as React from "react";
import CommandEmpty from "@/components/ui/command/command-empty";

interface FacetedEmptyProps extends React.ComponentProps<typeof CommandEmpty> {}

export default function FacetedEmpty({ ...props }: FacetedEmptyProps) {
  return <CommandEmpty data-slot="faceted-empty" {...props} />;
}
