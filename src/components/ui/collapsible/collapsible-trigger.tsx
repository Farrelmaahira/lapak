"use client";

import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible";

interface CollapsibleTriggerProps extends CollapsiblePrimitive.Trigger.Props {}

export default function CollapsibleTrigger({ ...props }: CollapsibleTriggerProps) {
  return <CollapsiblePrimitive.Trigger data-slot="collapsible-trigger" {...props} />;
}
