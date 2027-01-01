"use client";

import { Menu as MenuPrimitive } from "@base-ui/react/menu";

interface DropdownMenuSubProps extends MenuPrimitive.SubmenuRoot.Props {}

export default function DropdownMenuSub({ ...props }: DropdownMenuSubProps) {
  return <MenuPrimitive.SubmenuRoot data-slot="dropdown-menu-sub" {...props} />;
}
