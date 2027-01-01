"use client";

import { Menubar as MenubarPrimitive } from "@base-ui/react/menubar";
import cn from "@/lib/cn";

interface MenubarProps extends MenubarPrimitive.Props {}

export default function Menubar({ className, ...props }: MenubarProps) {
  return (
    <MenubarPrimitive
      data-slot="menubar"
      className={cn("flex h-8 items-center gap-0.5 rounded-lg border p-[3px]", className)}
      {...props}
    />
  );
}
