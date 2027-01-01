"use client";

import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer";

interface DrawerTriggerProps extends DrawerPrimitive.Trigger.Props {}

export default function DrawerTrigger({ ...props }: DrawerTriggerProps) {
  return <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />;
}
