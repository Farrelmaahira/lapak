"use client";

import { Combobox as ComboboxPrimitive } from "@base-ui/react";
import cn from "@/lib/cn";

interface ComboboxLabelProps extends ComboboxPrimitive.GroupLabel.Props {}

export default function ComboboxLabel({ className, ...props }: ComboboxLabelProps) {
  return (
    <ComboboxPrimitive.GroupLabel
      data-slot="combobox-label"
      className={cn("px-2 py-1.5 text-xs text-muted-foreground", className)}
      {...props}
    />
  );
}
