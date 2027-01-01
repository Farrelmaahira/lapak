"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface TableHeaderProps extends React.ComponentProps<"thead"> {}

export default function TableHeader({ className, ...props }: TableHeaderProps) {
  return <thead data-slot="table-header" className={cn("[&_tr]:border-b", className)} {...props} />;
}
