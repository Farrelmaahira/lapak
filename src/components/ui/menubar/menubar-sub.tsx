"use client";

import * as React from "react";
import DropdownMenuSub from "@/components/ui/dropdown-menu/dropdown-menu-sub";

interface MenubarSubProps extends React.ComponentProps<typeof DropdownMenuSub> {}

export default function MenubarSub({ ...props }: MenubarSubProps) {
  return <DropdownMenuSub data-slot="menubar-sub" {...props} />;
}
