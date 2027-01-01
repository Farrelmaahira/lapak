"use client";

import { Popover as PopoverPrimitive } from "@base-ui/react/popover";

interface PopoverProps extends PopoverPrimitive.Root.Props {}

export default function Popover({ ...props }: PopoverProps) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />;
}
