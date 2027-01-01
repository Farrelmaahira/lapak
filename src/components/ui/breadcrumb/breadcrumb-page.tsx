import * as React from "react";
import cn from "@/lib/cn";

interface BreadcrumbPageProps extends React.ComponentProps<"span"> {}

export default function BreadcrumbPage({ className, ...props }: BreadcrumbPageProps) {
  return (
    <span
      data-slot="breadcrumb-page"
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn("font-normal text-foreground", className)}
      {...props}
    />
  );
}
