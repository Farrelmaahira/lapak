"use client";

import * as React from "react";
import DropdownMenuTrigger from "@/components/ui/dropdown-menu/dropdown-menu-trigger";
import cn from "@/lib/cn";

interface MenubarTriggerProps extends React.ComponentProps<typeof DropdownMenuTrigger> {}

export default function MenubarTrigger({ className, ...props }: MenubarTriggerProps) {
  return (
    <DropdownMenuTrigger
      data-slot="menubar-trigger"
      className={cn(
        "flex items-center rounded-sm px-1.5 py-[2px] text-sm font-medium outline-hidden select-none hover:bg-muted aria-expanded:bg-muted",
        className,
      )}
      {...props}
    />
  );
}
