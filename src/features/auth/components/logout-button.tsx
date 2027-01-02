"use client";

import Icons from "@/components/icons";
import SidebarMenuButton from "@/components/ui/sidebar/sidebar-menu-button";
import SidebarMenuItem from "@/components/ui/sidebar/sidebar-menu-item";
import useLogout from "../hooks/use-logout";

export default function LogoutButton() {
  const { logout, isPending } = useLogout();
  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        type="button"
        tooltip="Keluar"
        disabled={isPending}
        onClick={logout}
      >
        <Icons.logout aria-hidden />
        <span>Keluar</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}
