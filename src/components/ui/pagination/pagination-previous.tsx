import * as React from "react";
import { IconChevronLeft } from "@tabler/icons-react";
import cn from "@/lib/cn";
import PaginationLink from "./pagination-link";

interface PaginationPreviousProps extends React.ComponentProps<typeof PaginationLink> {
  text?: string;
}

export default function PaginationPrevious({
  className,
  text = "Previous",
  ...props
}: PaginationPreviousProps) {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      size="default"
      className={cn("pl-1.5!", className)}
      {...props}
    >
      <IconChevronLeft data-icon="inline-start" />
      <span className="hidden sm:block">{text}</span>
    </PaginationLink>
  );
}
