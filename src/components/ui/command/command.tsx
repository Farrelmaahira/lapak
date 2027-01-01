"use client";

import * as React from "react";
import { Command as CommandPrimitive } from "cmdk";
import cn from "@/lib/cn";

interface CommandProps extends React.ComponentProps<typeof CommandPrimitive> {}

export default function Command({ className, ...props }: CommandProps) {
  return (
    <CommandPrimitive
      data-slot="command"
      className={cn(
        "flex size-full flex-col overflow-hidden rounded-3xl p-2 text-popover-foreground",
        className,
      )}
      {...props}
    />
  );
}
