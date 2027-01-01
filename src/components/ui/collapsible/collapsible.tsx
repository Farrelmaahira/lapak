"use client";

import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible";

interface CollapsibleProps extends CollapsiblePrimitive.Root.Props {}

export default function Collapsible({ ...props }: CollapsibleProps) {
  return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />;
}
