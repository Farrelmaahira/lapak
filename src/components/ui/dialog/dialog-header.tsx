"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface DialogHeaderProps extends React.ComponentProps<"div"> {}

export default function DialogHeader({ className, ...props }: DialogHeaderProps) {
  return (
    <div data-slot="dialog-header" className={cn("flex flex-col gap-1", className)} {...props} />
  );
}
