"use client";

import { Combobox as ComboboxPrimitive } from "@base-ui/react";
import cn from "@/lib/cn";

interface ComboboxSeparatorProps extends ComboboxPrimitive.Separator.Props {}

export default function ComboboxSeparator({ className, ...props }: ComboboxSeparatorProps) {
  return (
    <ComboboxPrimitive.Separator
      data-slot="combobox-separator"
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  );
}
