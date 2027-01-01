"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface TableCaptionProps extends React.ComponentProps<"caption"> {}

export default function TableCaption({ className, ...props }: TableCaptionProps) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("mt-4 text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}
