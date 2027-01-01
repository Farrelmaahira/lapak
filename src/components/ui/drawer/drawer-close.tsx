"use client";

import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer";

interface DrawerCloseProps extends DrawerPrimitive.Close.Props {}

export default function DrawerClose({ ...props }: DrawerCloseProps) {
  return <DrawerPrimitive.Close data-slot="drawer-close" {...props} />;
}
