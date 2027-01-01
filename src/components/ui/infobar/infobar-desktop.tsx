"use client";

import * as React from "react";
import cn from "@/lib/cn";
import { type InfobarProps } from "./infobar-types";
import useInfobar from "./use-infobar";

export default function InfobarDesktop({
  side = "left",
  variant = "sidebar",
  collapsible = "offcanvas",
  className,
  children,
  ...props
}: InfobarProps) {
  const { state, isPathnameChanging } = useInfobar();

  return (
    <div
      className="group peer text-sidebar-foreground relative hidden md:block"
      data-state={state}
      data-collapsible={state === "collapsed" ? collapsible : ""}
      data-variant={variant}
      data-side={side}
      data-slot="infobar"
      style={
        {
          "--infobar-transition-duration": isPathnameChanging ? "0ms" : "300ms",
        } as React.CSSProperties
      }
    >
      <div
        data-slot="infobar-container"
        className={cn(
          "sticky top-0 z-30 hidden h-[calc(100dvh-3.5rem)] w-(--infobar-width) shrink-0 overflow-hidden rounded-tl-xl border-l border-t transition-[width,opacity] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] md:flex",
          "group-data-[collapsible=offcanvas]:w-0 group-data-[collapsible=offcanvas]:overflow-hidden group-data-[collapsible=offcanvas]:border-0 group-data-[collapsible=offcanvas]:opacity-0",
          className,
        )}
        {...props}
      >
        <div
          data-infobar="infobar"
          data-slot="infobar-inner"
          className="bg-sidebar text-sidebar-foreground flex h-full w-full flex-col overflow-y-auto"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
