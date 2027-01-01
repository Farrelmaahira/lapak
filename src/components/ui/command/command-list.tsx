"use client";

import * as React from "react";
import { Command as CommandPrimitive } from "cmdk";
import cn from "@/lib/cn";

interface CommandListProps extends React.ComponentProps<typeof CommandPrimitive.List> {}

export default function CommandList({ className, ...props }: CommandListProps) {
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      className={cn(
        "no-scrollbar max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto outline-none",
        className,
      )}
      {...props}
    />
  );
}
