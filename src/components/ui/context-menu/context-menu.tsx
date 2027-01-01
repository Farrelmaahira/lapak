"use client";

import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu";

interface ContextMenuProps extends ContextMenuPrimitive.Root.Props {}

export default function ContextMenu({ ...props }: ContextMenuProps) {
  return <ContextMenuPrimitive.Root data-slot="context-menu" {...props} />;
}
