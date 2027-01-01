"use client";

import * as React from "react";
import DropdownMenuRadioGroup from "@/components/ui/dropdown-menu/dropdown-menu-radio-group";

interface MenubarRadioGroupProps extends React.ComponentProps<typeof DropdownMenuRadioGroup> {}

export default function MenubarRadioGroup({ ...props }: MenubarRadioGroupProps) {
  return <DropdownMenuRadioGroup data-slot="menubar-radio-group" {...props} />;
}
