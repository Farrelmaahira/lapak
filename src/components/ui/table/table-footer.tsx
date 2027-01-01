"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface TableFooterProps extends React.ComponentProps<"tfoot"> {}

export default function TableFooter({ className, ...props }: TableFooterProps) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", className)}
      {...props}
    />
  );
}
