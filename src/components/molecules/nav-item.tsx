"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icons from "@/components/icons";
import SidebarMenuButton from "@/components/ui/sidebar/sidebar-menu-button";
import SidebarMenuItem from "@/components/ui/sidebar/sidebar-menu-item";
import useSidebar from "@/components/ui/sidebar/use-sidebar";
import findPage from "@/config/find-page";
import pages, { type PageKey } from "@/config/pages";

interface NavItemProps {
  page: PageKey;
}

export default function NavItem({ page }: NavItemProps) {
  const { href, menu, icon } = pages[page];
  const isActive = findPage(usePathname()).href === href;
  const { setOpenMobile } = useSidebar();
  const Icon = Icons[icon];
  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        render={
          <Link
            href={href}
            aria-current={isActive ? "page" : undefined}
            onClick={() => setOpenMobile(false)}
          />
        }
        tooltip={menu}
        isActive={isActive}
      >
        <Icon aria-hidden />
        <span>{menu}</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}
