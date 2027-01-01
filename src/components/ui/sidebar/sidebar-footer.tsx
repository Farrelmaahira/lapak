"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface SidebarFooterProps extends React.ComponentProps<"div"> {}

export default function SidebarFooter({ className, ...props }: SidebarFooterProps) {
  return (
    <div
      data-slot="sidebar-footer"
      data-sidebar="footer"
      className={cn("flex flex-col gap-2 p-3", className)}
      {...props}
    />
  );
}
