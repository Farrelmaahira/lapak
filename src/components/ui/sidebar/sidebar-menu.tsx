"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface SidebarMenuProps extends React.ComponentProps<"ul"> {}

export default function SidebarMenu({ className, ...props }: SidebarMenuProps) {
  return (
    <ul
      data-slot="sidebar-menu"
      data-sidebar="menu"
      className={cn("flex w-full min-w-0 flex-col gap-1", className)}
      {...props}
    />
  );
}
