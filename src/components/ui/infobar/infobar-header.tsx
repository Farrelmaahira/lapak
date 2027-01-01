"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface InfobarHeaderProps extends React.ComponentProps<"div"> {}

export default function InfobarHeader({ className, ...props }: InfobarHeaderProps) {
  return (
    <div
      data-slot="infobar-header"
      data-infobar="header"
      className={cn("flex flex-col gap-2 p-2", className)}
      {...props}
    />
  );
}
