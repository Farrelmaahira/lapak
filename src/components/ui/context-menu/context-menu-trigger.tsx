"use client";

import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu";
import cn from "@/lib/cn";

interface ContextMenuTriggerProps extends ContextMenuPrimitive.Trigger.Props {}

export default function ContextMenuTrigger({ className, ...props }: ContextMenuTriggerProps) {
  return (
    <ContextMenuPrimitive.Trigger
      data-slot="context-menu-trigger"
      className={cn("select-none", className)}
      {...props}
    />
  );
}
