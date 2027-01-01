"use client";

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";

interface TooltipTriggerProps extends TooltipPrimitive.Trigger.Props {}

export default function TooltipTrigger({ ...props }: TooltipTriggerProps) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />;
}
