"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface InfobarGroupProps extends React.ComponentProps<"div"> {}

export default function InfobarGroup({ className, ...props }: InfobarGroupProps) {
  return (
    <div
      data-slot="infobar-group"
      data-infobar="group"
      className={cn("relative flex w-full min-w-0 flex-col p-2", className)}
      {...props}
    />
  );
}
