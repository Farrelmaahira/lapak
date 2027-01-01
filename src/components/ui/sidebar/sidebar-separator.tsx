"use client";

import * as React from "react";
import Separator from "@/components/ui/separator/separator";
import cn from "@/lib/cn";

interface SidebarSeparatorProps extends React.ComponentProps<typeof Separator> {}

export default function SidebarSeparator({ className, ...props }: SidebarSeparatorProps) {
  return (
    <Separator
      data-slot="sidebar-separator"
      data-sidebar="separator"
      className={cn("mx-2 w-auto bg-sidebar-border", className)}
      {...props}
    />
  );
}
