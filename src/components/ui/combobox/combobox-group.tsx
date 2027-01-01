"use client";

import { Combobox as ComboboxPrimitive } from "@base-ui/react";
import cn from "@/lib/cn";

interface ComboboxGroupProps extends ComboboxPrimitive.Group.Props {}

export default function ComboboxGroup({ className, ...props }: ComboboxGroupProps) {
  return (
    <ComboboxPrimitive.Group data-slot="combobox-group" className={cn(className)} {...props} />
  );
}
