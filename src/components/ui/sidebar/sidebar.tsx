"use client";

import cn from "@/lib/cn";
import SidebarDesktop from "./sidebar-desktop";
import SidebarMobile from "./sidebar-mobile";
import { type SidebarProps } from "./sidebar-types";
import useSidebar from "./use-sidebar";

export default function Sidebar(props: SidebarProps) {
  const { isMobile } = useSidebar();

  if (props.collapsible === "none") {
    const { side: _side, variant: _variant, collapsible: _collapsible, className, ...rest } = props;
    return (
      <div
        data-slot="sidebar"
        className={cn(
          "flex h-full w-(--sidebar-width) flex-col bg-sidebar text-sidebar-foreground",
          className,
        )}
        {...rest}
      />
    );
  }

  return isMobile ? <SidebarMobile {...props} /> : <SidebarDesktop {...props} />;
}
