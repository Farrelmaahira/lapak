"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface SidebarMenuItemProps extends React.ComponentProps<"li"> {}

export default function SidebarMenuItem({ className, ...props }: SidebarMenuItemProps) {
  return (
    <li
      data-slot="sidebar-menu-item"
      data-sidebar="menu-item"
      className={cn("group/menu-item relative", className)}
      {...props}
    />
  );
}
