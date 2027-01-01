import * as React from "react";

interface PaginationItemProps extends React.ComponentProps<"li"> {}

export default function PaginationItem({ ...props }: PaginationItemProps) {
  return <li data-slot="pagination-item" {...props} />;
}
