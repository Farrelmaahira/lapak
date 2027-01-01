"use client";

import { Select as SelectPrimitive } from "@base-ui/react/select";
import cn from "@/lib/cn";

interface SelectGroupProps extends SelectPrimitive.Group.Props {}

export default function SelectGroup({ className, ...props }: SelectGroupProps) {
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={cn("scroll-my-1 p-1", className)}
      {...props}
    />
  );
}
