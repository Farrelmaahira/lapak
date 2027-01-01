import * as React from "react";
import { IconDots } from "@tabler/icons-react";
import cn from "@/lib/cn";

interface BreadcrumbEllipsisProps extends React.ComponentProps<"span"> {}

export default function BreadcrumbEllipsis({ className, ...props }: BreadcrumbEllipsisProps) {
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      className={cn("flex size-5 items-center justify-center [&>svg]:size-4", className)}
      {...props}
    >
      <IconDots />
      <span className="sr-only">More</span>
    </span>
  );
}
