"use client";

import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu";

interface ContextMenuSubProps extends ContextMenuPrimitive.SubmenuRoot.Props {}

export default function ContextMenuSub({ ...props }: ContextMenuSubProps) {
  return <ContextMenuPrimitive.SubmenuRoot data-slot="context-menu-sub" {...props} />;
}
