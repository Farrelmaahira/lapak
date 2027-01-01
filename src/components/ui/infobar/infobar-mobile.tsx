"use client";

import * as React from "react";
import Sheet from "@/components/ui/sheet/sheet";
import SheetContent from "@/components/ui/sheet/sheet-content";
import SheetHeader from "@/components/ui/sheet/sheet-header";
import SheetTitle from "@/components/ui/sheet/sheet-title";
import SheetDescription from "@/components/ui/sheet/sheet-description";
import { type InfobarProps } from "./infobar-types";
import useInfobar from "./use-infobar";

const INFOBAR_WIDTH_MOBILE = "22rem";

export default function InfobarMobile({ side = "left", children, ...props }: InfobarProps) {
  const { setOpen, openMobile, setOpenMobile } = useInfobar();

  return (
    <Sheet
      open={openMobile}
      onOpenChange={(value) => {
        setOpenMobile(value);
        setOpen(value);
      }}
      {...props}
    >
      <SheetContent
        data-infobar="infobar"
        data-slot="infobar"
        data-mobile="true"
        className="bg-sidebar text-sidebar-foreground w-(--infobar-width) p-0 [&>button]:hidden"
        style={
          {
            "--infobar-width": INFOBAR_WIDTH_MOBILE,
          } as React.CSSProperties
        }
        side={side}
      >
        <SheetHeader className="sr-only">
          <SheetTitle>Infobar</SheetTitle>
          <SheetDescription>Displays the mobile infobar.</SheetDescription>
        </SheetHeader>
        <div className="flex h-full w-full flex-col">{children}</div>
      </SheetContent>
    </Sheet>
  );
}
