"use client";

import { Combobox as ComboboxPrimitive } from "@base-ui/react";
import { IconSelector } from "@tabler/icons-react";
import cn from "@/lib/cn";

interface ComboboxTriggerProps extends ComboboxPrimitive.Trigger.Props {}

export default function ComboboxTrigger({
  className,
  children,
  ...props
}: ComboboxTriggerProps) {
  return (
    <ComboboxPrimitive.Trigger
      data-slot="combobox-trigger"
      className={cn("[&_svg:not([class*='size-'])]:size-4", className)}
      {...props}
    >
      {children}
      <IconSelector className="pointer-events-none size-4 text-muted-foreground" />
    </ComboboxPrimitive.Trigger>
  );
}
