import * as React from "react";
import cn from "@/lib/cn";

interface BreadcrumbItemProps extends React.ComponentProps<"li"> {}

export default function BreadcrumbItem({ className, ...props }: BreadcrumbItemProps) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  );
}
