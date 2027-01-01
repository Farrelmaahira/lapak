"use client";

import * as React from "react";
import { Select as SelectPrimitive } from "@base-ui/react/select";
import { IconChevronUp } from "@tabler/icons-react";
import cn from "@/lib/cn";

interface SelectScrollUpButtonProps extends React.ComponentProps<
  typeof SelectPrimitive.ScrollUpArrow
> {}

export default function SelectScrollUpButton({ className, ...props }: SelectScrollUpButtonProps) {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      className={cn(
        "top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      <IconChevronUp />
    </SelectPrimitive.ScrollUpArrow>
  );
}
