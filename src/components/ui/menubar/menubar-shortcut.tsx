"use client";

import * as React from "react";
import DropdownMenuShortcut from "@/components/ui/dropdown-menu/dropdown-menu-shortcut";
import cn from "@/lib/cn";

interface MenubarShortcutProps extends React.ComponentProps<typeof DropdownMenuShortcut> {}

export default function MenubarShortcut({ className, ...props }: MenubarShortcutProps) {
  return (
    <DropdownMenuShortcut
      data-slot="menubar-shortcut"
      className={cn(
        "ml-auto text-xs tracking-widest text-muted-foreground group-focus/menubar-item:text-accent-foreground",
        className,
      )}
      {...props}
    />
  );
}
