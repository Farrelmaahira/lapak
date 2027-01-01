"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface PopoverHeaderProps extends React.ComponentProps<"div"> {}

export default function PopoverHeader({ className, ...props }: PopoverHeaderProps) {
  return (
    <div
      data-slot="popover-header"
      className={cn("flex flex-col gap-0.5 text-sm", className)}
      {...props}
    />
  );
}
