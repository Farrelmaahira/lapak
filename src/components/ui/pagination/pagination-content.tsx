import * as React from "react";
import cn from "@/lib/cn";

interface PaginationContentProps extends React.ComponentProps<"ul"> {}

export default function PaginationContent({ className, ...props }: PaginationContentProps) {
  return (
    <ul
      data-slot="pagination-content"
      className={cn("flex items-center gap-0.5", className)}
      {...props}
    />
  );
}
