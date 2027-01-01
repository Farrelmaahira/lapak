"use client";

import * as React from "react";
import DropdownMenuSeparator from "@/components/ui/dropdown-menu/dropdown-menu-separator";
import cn from "@/lib/cn";

interface MenubarSeparatorProps extends React.ComponentProps<typeof DropdownMenuSeparator> {}

export default function MenubarSeparator({ className, ...props }: MenubarSeparatorProps) {
  return (
    <DropdownMenuSeparator
      data-slot="menubar-separator"
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  );
}
