"use client";

import { Combobox as ComboboxPrimitive } from "@base-ui/react";
import cn from "@/lib/cn";

interface ComboboxEmptyProps extends ComboboxPrimitive.Empty.Props {}

export default function ComboboxEmpty({
  className,
  ...props
}: ComboboxEmptyProps) {
  return (
    <ComboboxPrimitive.Empty
      data-slot="combobox-empty"
      className={cn(
        "hidden w-full justify-center py-2 text-center text-[0.9375rem] text-muted-foreground group-data-empty/combobox-content:flex",
        className,
      )}
      {...props}
    />
  );
}
