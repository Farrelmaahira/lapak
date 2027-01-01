"use client";

import * as React from "react";
import Input from "@/components/ui/input/input";
import cn from "@/lib/cn";

interface SidebarInputProps extends React.ComponentProps<typeof Input> {}

export default function SidebarInput({ className, ...props }: SidebarInputProps) {
  return (
    <Input
      data-slot="sidebar-input"
      data-sidebar="input"
      className={cn("h-8 w-full bg-background shadow-none", className)}
      {...props}
    />
  );
}
