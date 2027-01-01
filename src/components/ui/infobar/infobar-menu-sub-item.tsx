"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface InfobarMenuSubItemProps extends React.ComponentProps<"li"> {}

export default function InfobarMenuSubItem({ className, ...props }: InfobarMenuSubItemProps) {
  return (
    <li
      data-slot="infobar-menu-sub-item"
      data-infobar="menu-sub-item"
      className={cn("group/menu-sub-item relative", className)}
      {...props}
    />
  );
}
