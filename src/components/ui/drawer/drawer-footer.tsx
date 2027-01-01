"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface DrawerFooterProps extends React.ComponentProps<"div"> {}

export default function DrawerFooter({ className, ...props }: DrawerFooterProps) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn("mt-auto flex shrink-0 flex-col gap-2 p-4 pt-0", className)}
      {...props}
    />
  );
}
