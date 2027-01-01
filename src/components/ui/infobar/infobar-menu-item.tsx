"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface InfobarMenuItemProps extends React.ComponentProps<"li"> {}

export default function InfobarMenuItem({ className, ...props }: InfobarMenuItemProps) {
  return (
    <li
      data-slot="infobar-menu-item"
      data-infobar="menu-item"
      className={cn("group/menu-item relative", className)}
      {...props}
    />
  );
}
