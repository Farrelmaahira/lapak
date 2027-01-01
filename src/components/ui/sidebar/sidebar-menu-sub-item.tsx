"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface SidebarMenuSubItemProps extends React.ComponentProps<"li"> {}

export default function SidebarMenuSubItem({ className, ...props }: SidebarMenuSubItemProps) {
  return (
    <li
      data-slot="sidebar-menu-sub-item"
      data-sidebar="menu-sub-item"
      className={cn("group/menu-sub-item relative", className)}
      {...props}
    />
  );
}
