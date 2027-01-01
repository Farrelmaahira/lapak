import * as React from "react";
import { IconChevronRight } from "@tabler/icons-react";
import cn from "@/lib/cn";
import PaginationLink from "./pagination-link";

interface PaginationNextProps extends React.ComponentProps<typeof PaginationLink> {
  text?: string;
}

export default function PaginationNext({
  className,
  text = "Next",
  ...props
}: PaginationNextProps) {
  return (
    <PaginationLink
      aria-label="Go to next page"
      size="default"
      className={cn("pr-1.5!", className)}
      {...props}
    >
      <span className="hidden sm:block">{text}</span>
      <IconChevronRight data-icon="inline-end" />
    </PaginationLink>
  );
}
