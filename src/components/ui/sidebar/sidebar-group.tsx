"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface SidebarGroupProps extends React.ComponentProps<"div"> {}

export default function SidebarGroup({ className, ...props }: SidebarGroupProps) {
  return (
    <div
      data-slot="sidebar-group"
      data-sidebar="group"
      className={cn("relative flex w-full min-w-0 flex-col p-3", className)}
      {...props}
    />
  );
}
