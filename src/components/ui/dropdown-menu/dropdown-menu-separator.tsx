"use client";

import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import cn from "@/lib/cn";

interface DropdownMenuSeparatorProps extends MenuPrimitive.Separator.Props {}

export default function DropdownMenuSeparator({ className, ...props }: DropdownMenuSeparatorProps) {
  return (
    <MenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  );
}
