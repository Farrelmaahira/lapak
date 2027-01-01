"use client";

import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer";

interface DrawerPortalProps extends DrawerPrimitive.Portal.Props {}

export default function DrawerPortal({ ...props }: DrawerPortalProps) {
  return <DrawerPrimitive.Portal data-slot="drawer-portal" {...props} />;
}
