import * as React from "react";
import { IconDots } from "@tabler/icons-react";
import cn from "@/lib/cn";

interface PaginationEllipsisProps extends React.ComponentProps<"span"> {}

export default function PaginationEllipsis({ className, ...props }: PaginationEllipsisProps) {
  return (
    <span
      aria-hidden
      data-slot="pagination-ellipsis"
      className={cn(
        "flex size-8 items-center justify-center [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      <IconDots />
      <span className="sr-only">More pages</span>
    </span>
  );
}
