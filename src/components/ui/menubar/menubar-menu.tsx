"use client";

import * as React from "react";
import DropdownMenu from "@/components/ui/dropdown-menu/dropdown-menu";

interface MenubarMenuProps extends React.ComponentProps<typeof DropdownMenu> {}

export default function MenubarMenu({ ...props }: MenubarMenuProps) {
  return <DropdownMenu data-slot="menubar-menu" {...props} />;
}
