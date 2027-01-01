"use client";

import * as React from "react";
import Sheet from "@/components/ui/sheet/sheet";
import SheetContent from "@/components/ui/sheet/sheet-content";
import SheetHeader from "@/components/ui/sheet/sheet-header";
import SheetTitle from "@/components/ui/sheet/sheet-title";
import SheetDescription from "@/components/ui/sheet/sheet-description";
import { type SidebarProps } from "./sidebar-types";
import useSidebar from "./use-sidebar";

const SIDEBAR_WIDTH_MOBILE = "16rem";

export default function SidebarMobile({ side = "left", children, dir, ...props }: SidebarProps) {
  const { openMobile, setOpenMobile } = useSidebar();

  return (
    <Sheet open={openMobile} onOpenChange={setOpenMobile} {...props}>
      <SheetContent
        dir={dir}
        data-sidebar="sidebar"
        data-slot="sidebar"
        data-mobile="true"
        className="w-(--sidebar-width) bg-sidebar p-0 text-sidebar-foreground [&>button]:hidden"
        style={
          {
            "--sidebar-width": SIDEBAR_WIDTH_MOBILE,
          } as React.CSSProperties
        }
        side={side}
      >
        <SheetHeader className="sr-only">
          <SheetTitle>Sidebar</SheetTitle>
          <SheetDescription>Displays the mobile sidebar.</SheetDescription>
        </SheetHeader>
        <div className="flex h-full w-full flex-col">{children}</div>
      </SheetContent>
    </Sheet>
  );
}
