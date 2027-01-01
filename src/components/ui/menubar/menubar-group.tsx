"use client";

import * as React from "react";
import DropdownMenuGroup from "@/components/ui/dropdown-menu/dropdown-menu-group";

interface MenubarGroupProps extends React.ComponentProps<typeof DropdownMenuGroup> {}

export default function MenubarGroup({ ...props }: MenubarGroupProps) {
  return <DropdownMenuGroup data-slot="menubar-group" {...props} />;
}
