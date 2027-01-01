"use client";

import * as React from "react";
import DropdownMenuPortal from "@/components/ui/dropdown-menu/dropdown-menu-portal";

interface MenubarPortalProps extends React.ComponentProps<typeof DropdownMenuPortal> {}

export default function MenubarPortal({ ...props }: MenubarPortalProps) {
  return <DropdownMenuPortal data-slot="menubar-portal" {...props} />;
}
