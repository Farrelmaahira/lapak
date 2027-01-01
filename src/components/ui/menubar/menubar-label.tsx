"use client";

import * as React from "react";
import DropdownMenuLabel from "@/components/ui/dropdown-menu/dropdown-menu-label";
import cn from "@/lib/cn";

interface MenubarLabelProps extends React.ComponentProps<typeof DropdownMenuLabel> {
  inset?: boolean;
}

export default function MenubarLabel({ className, inset, ...props }: MenubarLabelProps) {
  return (
    <DropdownMenuLabel
      data-slot="menubar-label"
      data-inset={inset}
      className={cn("px-1.5 py-1 text-sm font-medium data-inset:pl-7", className)}
      {...props}
    />
  );
}
