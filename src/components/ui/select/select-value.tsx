"use client";

import { Select as SelectPrimitive } from "@base-ui/react/select";
import cn from "@/lib/cn";

interface SelectValueProps extends SelectPrimitive.Value.Props {}

export default function SelectValue({ className, ...props }: SelectValueProps) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={cn("flex flex-1 text-left", className)}
      {...props}
    />
  );
}
