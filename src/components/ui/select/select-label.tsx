"use client";

import { Select as SelectPrimitive } from "@base-ui/react/select";
import cn from "@/lib/cn";

interface SelectLabelProps extends SelectPrimitive.GroupLabel.Props {}

export default function SelectLabel({ className, ...props }: SelectLabelProps) {
  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-label"
      className={cn("px-1.5 py-1 text-xs text-muted-foreground", className)}
      {...props}
    />
  );
}
