"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface SheetFooterProps extends React.ComponentProps<"div"> {}

export default function SheetFooter({ className, ...props }: SheetFooterProps) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("mt-auto flex flex-col gap-2 p-4", className)}
      {...props}
    />
  );
}
