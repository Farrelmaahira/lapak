"use client";

import * as React from "react";
import DropdownMenuSubTrigger from "@/components/ui/dropdown-menu/dropdown-menu-sub-trigger";
import cn from "@/lib/cn";

interface MenubarSubTriggerProps extends React.ComponentProps<typeof DropdownMenuSubTrigger> {
  inset?: boolean;
}

export default function MenubarSubTrigger({ className, inset, ...props }: MenubarSubTriggerProps) {
  return (
    <DropdownMenuSubTrigger
      data-slot="menubar-sub-trigger"
      data-inset={inset}
      className={cn(
        "gap-1.5 rounded-md px-1.5 py-1 text-sm focus:bg-accent focus:text-accent-foreground data-inset:pl-7 data-open:bg-accent data-open:text-accent-foreground [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  );
}
