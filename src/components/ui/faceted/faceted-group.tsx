"use client";

import * as React from "react";
import CommandGroup from "@/components/ui/command/command-group";

interface FacetedGroupProps extends React.ComponentProps<typeof CommandGroup> {}

export default function FacetedGroup({ ...props }: FacetedGroupProps) {
  return <CommandGroup data-slot="faceted-group" {...props} />;
}
