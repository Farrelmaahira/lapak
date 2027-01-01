"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface TableBodyProps extends React.ComponentProps<"tbody"> {}

export default function TableBody({ className, ...props }: TableBodyProps) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0", className)}
      {...props}
    />
  );
}
