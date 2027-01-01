"use client";

import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu";
import cn from "@/lib/cn";

interface ContextMenuLabelProps extends ContextMenuPrimitive.GroupLabel.Props {
  inset?: boolean;
}

export default function ContextMenuLabel({ className, inset, ...props }: ContextMenuLabelProps) {
  return (
    <ContextMenuPrimitive.GroupLabel
      data-slot="context-menu-label"
      data-inset={inset}
      className={cn(
        "px-1.5 py-1 text-xs font-medium text-muted-foreground data-inset:pl-7",
        className,
      )}
      {...props}
    />
  );
}
