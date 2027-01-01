"use client";

import { Select as SelectPrimitive } from "@base-ui/react/select";
import { IconCheck } from "@tabler/icons-react";
import cn from "@/lib/cn";

interface SelectItemProps extends SelectPrimitive.Item.Props {}

export default function SelectItem({ className, children, ...props }: SelectItemProps) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "relative flex w-full cursor-default items-center gap-1.5 rounded-full py-2 pr-9 pl-3.5 text-[0.9375rem] outline-hidden select-none not-data-selected:data-highlighted:bg-accent data-selected:bevel data-selected:bg-foreground data-selected:font-medium data-selected:text-background data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
        className,
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="flex flex-1 shrink-0 gap-2 whitespace-nowrap">
        {children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator
        render={
          <span className="pointer-events-none absolute right-3 flex size-4 items-center justify-center" />
        }
      >
        <IconCheck className="pointer-events-none" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}
