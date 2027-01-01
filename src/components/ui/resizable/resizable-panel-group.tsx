"use client";

import * as ResizablePrimitive from "react-resizable-panels";
import cn from "@/lib/cn";

interface ResizablePanelGroupProps extends ResizablePrimitive.GroupProps {}

export default function ResizablePanelGroup({ className, ...props }: ResizablePanelGroupProps) {
  return (
    <ResizablePrimitive.Group
      data-slot="resizable-panel-group"
      className={cn("flex h-full w-full aria-[orientation=vertical]:flex-col", className)}
      {...props}
    />
  );
}
