"use client";

import * as React from "react";
import { IconLayoutSidebar } from "@tabler/icons-react";
import Button from "@/components/ui/button/button";
import cn from "@/lib/cn";
import useSidebar from "./use-sidebar";

interface SidebarTriggerProps extends React.ComponentProps<typeof Button> {}

export default function SidebarTrigger({ className, onClick, ...props }: SidebarTriggerProps) {
  const { toggleSidebar } = useSidebar();

  return (
    <Button
      data-sidebar="trigger"
      data-slot="sidebar-trigger"
      variant="ghost"
      size="icon-sm"
      className={cn(className)}
      onClick={(event) => {
        onClick?.(event);
        toggleSidebar();
      }}
      {...props}
    >
      <IconLayoutSidebar />
      <span className="sr-only">Toggle Sidebar</span>
    </Button>
  );
}
