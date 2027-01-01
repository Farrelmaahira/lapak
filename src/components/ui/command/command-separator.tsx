"use client";

import * as React from "react";
import { Command as CommandPrimitive } from "cmdk";
import cn from "@/lib/cn";

interface CommandSeparatorProps extends React.ComponentProps<typeof CommandPrimitive.Separator> {}

export default function CommandSeparator({ className, ...props }: CommandSeparatorProps) {
  return (
    <CommandPrimitive.Separator
      data-slot="command-separator"
      className={cn("-mx-1 h-px bg-border", className)}
      {...props}
    />
  );
}
