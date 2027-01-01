"use client";

import { Select as SelectPrimitive } from "@base-ui/react/select";
import cn from "@/lib/cn";

interface SelectSeparatorProps extends SelectPrimitive.Separator.Props {}

export default function SelectSeparator({ className, ...props }: SelectSeparatorProps) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("pointer-events-none -mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  );
}
