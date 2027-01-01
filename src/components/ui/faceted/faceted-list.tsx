"use client";

import * as React from "react";
import CommandList from "@/components/ui/command/command-list";

interface FacetedListProps extends React.ComponentProps<typeof CommandList> {}

export default function FacetedList({ ...props }: FacetedListProps) {
  return <CommandList data-slot="faceted-list" {...props} />;
}
