import * as React from "react";
import cn from "@/lib/cn";

interface PaginationProps extends React.ComponentProps<"nav"> {}

export default function Pagination({ className, ...props }: PaginationProps) {
  return (
    <nav
      aria-label="pagination"
      data-slot="pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
      {...props}
    />
  );
}
