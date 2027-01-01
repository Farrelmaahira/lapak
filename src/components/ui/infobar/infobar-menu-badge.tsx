"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface InfobarMenuBadgeProps extends React.ComponentProps<"div"> {}

export default function InfobarMenuBadge({ className, ...props }: InfobarMenuBadgeProps) {
  return (
    <div
      data-slot="infobar-menu-badge"
      data-infobar="menu-badge"
      className={cn(
        "text-sidebar-foreground pointer-events-none absolute right-1 flex h-5 min-w-5 items-center justify-center rounded-md px-1 text-xs font-medium tabular-nums select-none",
        "peer-hover/menu-button:text-sidebar-accent-foreground peer-data-[active=true]/menu-button:text-sidebar-accent-foreground",
        "peer-data-[size=sm]/menu-button:top-1",
        "peer-data-[size=default]/menu-button:top-1.5",
        "peer-data-[size=lg]/menu-button:top-2.5",
        "group-data-[collapsible=icon]:hidden",
        className,
      )}
      {...props}
    />
  );
}
