"use client";

import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible";

interface CollapsibleContentProps extends CollapsiblePrimitive.Panel.Props {}

export default function CollapsibleContent({ ...props }: CollapsibleContentProps) {
  return <CollapsiblePrimitive.Panel data-slot="collapsible-content" {...props} />;
}
