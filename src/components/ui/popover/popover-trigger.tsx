"use client";

import { Popover as PopoverPrimitive } from "@base-ui/react/popover";

interface PopoverTriggerProps extends PopoverPrimitive.Trigger.Props {}

export default function PopoverTrigger({ ...props }: PopoverTriggerProps) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />;
}
