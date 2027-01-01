"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface TableHeadProps extends React.ComponentProps<"th"> {}

export default function TableHead({ className, ...props }: TableHeadProps) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "h-12 px-4 text-left align-middle text-[0.9375rem] font-medium whitespace-nowrap text-muted-foreground first:pl-6 last:pr-6 [&:has([role=checkbox])]:pr-0",
        className,
      )}
      {...props}
    />
  );
}
