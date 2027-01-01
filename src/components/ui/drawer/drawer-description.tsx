"use client";

import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer";
import cn from "@/lib/cn";

interface DrawerDescriptionProps extends DrawerPrimitive.Description.Props {}

export default function DrawerDescription({ className, ...props }: DrawerDescriptionProps) {
  return (
    <DrawerPrimitive.Description
      data-slot="drawer-description"
      className={cn("text-sm text-balance text-muted-foreground", className)}
      {...props}
    />
  );
}
