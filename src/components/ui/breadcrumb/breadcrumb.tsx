import * as React from "react";
import cn from "@/lib/cn";

interface BreadcrumbProps extends React.ComponentProps<"nav"> {}

export default function Breadcrumb({ className, ...props }: BreadcrumbProps) {
  return (
    <nav aria-label="breadcrumb" data-slot="breadcrumb" className={cn(className)} {...props} />
  );
}
