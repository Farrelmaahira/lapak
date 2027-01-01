"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface ContextMenuShortcutProps extends React.ComponentProps<"span"> {}

export default function ContextMenuShortcut({ className, ...props }: ContextMenuShortcutProps) {
  return (
    <span
      data-slot="context-menu-shortcut"
      className={cn(
        "ml-auto text-xs tracking-widest text-muted-foreground group-focus/context-menu-item:text-accent-foreground",
        className,
      )}
      {...props}
    />
  );
}
