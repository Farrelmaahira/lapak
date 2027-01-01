"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface InfobarMenuSubProps extends React.ComponentProps<"ul"> {}

export default function InfobarMenuSub({ className, ...props }: InfobarMenuSubProps) {
  return (
    <ul
      data-slot="infobar-menu-sub"
      data-infobar="menu-sub"
      className={cn(
        "border-sidebar-border mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l px-2.5 py-0.5",
        "group-data-[collapsible=icon]:hidden",
        className,
      )}
      {...props}
    />
  );
}
