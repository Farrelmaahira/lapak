"use client";

import { Menu as MenuPrimitive } from "@base-ui/react/menu";

interface DropdownMenuPortalProps extends MenuPrimitive.Portal.Props {}

export default function DropdownMenuPortal({ ...props }: DropdownMenuPortalProps) {
  return <MenuPrimitive.Portal data-slot="dropdown-menu-portal" {...props} />;
}
