"use client";

import * as React from "react";
import Separator from "@/components/ui/separator/separator";
import cn from "@/lib/cn";

interface InfobarSeparatorProps extends React.ComponentProps<typeof Separator> {}

export default function InfobarSeparator({ className, ...props }: InfobarSeparatorProps) {
  return (
    <Separator
      data-slot="infobar-separator"
      data-infobar="separator"
      className={cn("bg-sidebar-border mx-2 w-auto", className)}
      {...props}
    />
  );
}
