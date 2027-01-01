"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface SidebarHeaderProps extends React.ComponentProps<"div"> {}

export default function SidebarHeader({ className, ...props }: SidebarHeaderProps) {
  return (
    <div
      data-slot="sidebar-header"
      data-sidebar="header"
      className={cn("flex flex-col gap-2 p-3", className)}
      {...props}
    />
  );
}
