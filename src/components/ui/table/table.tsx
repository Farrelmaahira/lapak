"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface TableProps extends React.ComponentProps<"table"> {}

export default function Table({ className, ...props }: TableProps) {
  return (
    <div data-slot="table-container" className="relative w-full overflow-x-auto">
      <table
        data-slot="table"
        className={cn("w-full caption-bottom text-base", className)}
        {...props}
      />
    </div>
  );
}
