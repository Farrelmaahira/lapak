"use client";

import * as React from "react";
import { Command as CommandPrimitive } from "cmdk";
import cn from "@/lib/cn";

interface CommandEmptyProps extends React.ComponentProps<typeof CommandPrimitive.Empty> {}

export default function CommandEmpty({ className, ...props }: CommandEmptyProps) {
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      className={cn("py-6 text-center text-sm", className)}
      {...props}
    />
  );
}
