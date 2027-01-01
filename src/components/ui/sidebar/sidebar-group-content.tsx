"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface SidebarGroupContentProps extends React.ComponentProps<"div"> {}

export default function SidebarGroupContent({ className, ...props }: SidebarGroupContentProps) {
  return (
    <div
      data-slot="sidebar-group-content"
      data-sidebar="group-content"
      className={cn("w-full text-sm", className)}
      {...props}
    />
  );
}
