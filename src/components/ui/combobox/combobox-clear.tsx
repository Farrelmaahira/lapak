"use client";

import { Combobox as ComboboxPrimitive } from "@base-ui/react";
import { IconX } from "@tabler/icons-react";
import InputGroupButton from "@/components/ui/input-group/input-group-button";
import cn from "@/lib/cn";

interface ComboboxClearProps extends ComboboxPrimitive.Clear.Props {}

export default function ComboboxClear({ className, ...props }: ComboboxClearProps) {
  return (
    <ComboboxPrimitive.Clear
      data-slot="combobox-clear"
      render={<InputGroupButton variant="ghost" size="icon-xs" />}
      className={cn(className)}
      {...props}
    >
      <IconX className="pointer-events-none" />
    </ComboboxPrimitive.Clear>
  );
}
