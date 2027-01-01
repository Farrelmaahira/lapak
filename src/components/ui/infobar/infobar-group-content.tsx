"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface InfobarGroupContentProps extends React.ComponentProps<"div"> {}

export default function InfobarGroupContent({ className, ...props }: InfobarGroupContentProps) {
  return (
    <div
      data-slot="infobar-group-content"
      data-infobar="group-content"
      className={cn("w-full text-sm", className)}
      {...props}
    />
  );
}
