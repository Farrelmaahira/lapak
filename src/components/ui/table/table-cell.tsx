"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface TableCellProps extends React.ComponentProps<"td"> {}

export default function TableCell({ className, ...props }: TableCellProps) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "px-4 py-3.5 align-middle whitespace-nowrap first:pl-6 last:pr-6 [&:has([role=checkbox])]:pr-0",
        className,
      )}
      {...props}
    />
  );
}
