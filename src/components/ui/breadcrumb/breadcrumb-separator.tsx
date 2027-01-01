import * as React from "react";
import { IconChevronRight } from "@tabler/icons-react";
import cn from "@/lib/cn";

interface BreadcrumbSeparatorProps extends React.ComponentProps<"li"> {}

export default function BreadcrumbSeparator({
  children,
  className,
  ...props
}: BreadcrumbSeparatorProps) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn("[&>svg]:size-3.5", className)}
      {...props}
    >
      {children ?? <IconChevronRight />}
    </li>
  );
}
