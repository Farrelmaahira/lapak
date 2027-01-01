"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface InfobarContentProps extends React.ComponentProps<"div"> {}

export default function InfobarContent({ className, ...props }: InfobarContentProps) {
  return (
    <div
      data-slot="infobar-content"
      data-infobar="content"
      className={cn(
        "flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden",
        className,
      )}
      {...props}
    />
  );
}
