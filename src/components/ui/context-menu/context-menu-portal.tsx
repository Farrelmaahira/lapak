"use client";

import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu";

interface ContextMenuPortalProps extends ContextMenuPrimitive.Portal.Props {}

export default function ContextMenuPortal({ ...props }: ContextMenuPortalProps) {
  return <ContextMenuPrimitive.Portal data-slot="context-menu-portal" {...props} />;
}
