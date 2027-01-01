"use client";

import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu";
import cn from "@/lib/cn";

interface ContextMenuSeparatorProps extends ContextMenuPrimitive.Separator.Props {}

export default function ContextMenuSeparator({ className, ...props }: ContextMenuSeparatorProps) {
  return (
    <ContextMenuPrimitive.Separator
      data-slot="context-menu-separator"
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  );
}
