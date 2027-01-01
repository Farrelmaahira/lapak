"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface SheetHeaderProps extends React.ComponentProps<"div"> {}

export default function SheetHeader({ className, ...props }: SheetHeaderProps) {
  return (
    <div
      data-slot="sheet-header"
      className={cn("flex flex-col gap-0.5 p-4", className)}
      {...props}
    />
  );
}
