import { Suspense } from "react";
import Brand from "@/components/molecules/brand";
import NavItem from "@/components/molecules/nav-item";
import Sidebar from "@/components/ui/sidebar/sidebar";
import SidebarContent from "@/components/ui/sidebar/sidebar-content";
import SidebarFooter from "@/components/ui/sidebar/sidebar-footer";
import SidebarGroup from "@/components/ui/sidebar/sidebar-group";
import SidebarGroupLabel from "@/components/ui/sidebar/sidebar-group-label";
import SidebarHeader from "@/components/ui/sidebar/sidebar-header";
import SidebarMenu from "@/components/ui/sidebar/sidebar-menu";
import SidebarMenuItem from "@/components/ui/sidebar/sidebar-menu-item";
import menuGroups from "@/config/menu-groups";
import LogoutButton from "@/features/auth/components/logout-button";

export default function AppSidebar() {
  return (
    <Sidebar collapsible="icon" variant="floating">
      <SidebarHeader className="pt-3 pb-0">
        <SidebarMenu>
          <SidebarMenuItem>
            <Brand />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent className="overflow-x-hidden pt-2">
        <Suspense>
          {menuGroups.map(({ label, pages }) => (
            <SidebarGroup key={label} className="py-0">
              <SidebarGroupLabel>{label}</SidebarGroupLabel>
              <SidebarMenu>
                {pages.map((page) => (
                  <NavItem key={page} page={page} />
                ))}
              </SidebarMenu>
            </SidebarGroup>
          ))}
        </Suspense>
      </SidebarContent>
      <SidebarFooter className="pb-3">
        <SidebarMenu>
          <Suspense>
            <NavItem page="business" />
          </Suspense>
          <LogoutButton />
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
