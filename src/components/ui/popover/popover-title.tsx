"use client";

import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import cn from "@/lib/cn";

interface PopoverTitleProps extends PopoverPrimitive.Title.Props {}

export default function PopoverTitle({ className, ...props }: PopoverTitleProps) {
  return (
    <PopoverPrimitive.Title
      data-slot="popover-title"
      className={cn("font-medium", className)}
      {...props}
    />
  );
}
