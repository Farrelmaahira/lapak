"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface InfobarMenuProps extends React.ComponentProps<"ul"> {}

export default function InfobarMenu({ className, ...props }: InfobarMenuProps) {
  return (
    <ul
      data-slot="infobar-menu"
      data-infobar="menu"
      className={cn("flex w-full min-w-0 flex-col gap-1", className)}
      {...props}
    />
  );
}
