"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface InfobarFooterProps extends React.ComponentProps<"div"> {}

export default function InfobarFooter({ className, ...props }: InfobarFooterProps) {
  return (
    <div
      data-slot="infobar-footer"
      data-infobar="footer"
      className={cn("flex flex-col gap-2 p-2", className)}
      {...props}
    />
  );
}
