"use client";

import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import cn from "@/lib/cn";

interface PopoverDescriptionProps extends PopoverPrimitive.Description.Props {}

export default function PopoverDescription({ className, ...props }: PopoverDescriptionProps) {
  return (
    <PopoverPrimitive.Description
      data-slot="popover-description"
      className={cn("text-muted-foreground", className)}
      {...props}
    />
  );
}
