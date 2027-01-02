"use client";

import { Combobox as ComboboxPrimitive } from "@base-ui/react";
import { IconCheck } from "@tabler/icons-react";
import optionVariants from "@/components/ui/select/option-variants";
import cn from "@/lib/cn";

interface ComboboxItemProps extends ComboboxPrimitive.Item.Props {}

export default function ComboboxItem({
  className,
  children,
  ...props
}: ComboboxItemProps) {
  return (
    <ComboboxPrimitive.Item
      data-slot="combobox-item"
      className={cn(optionVariants(), className)}
      {...props}
    >
      {children}
      <ComboboxPrimitive.ItemIndicator
        render={
          <span className="pointer-events-none absolute right-3 flex size-4 items-center justify-center" />
        }
      >
        <IconCheck className="pointer-events-none" />
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  );
}
