"use client";

import * as React from "react";
import { Command as CommandPrimitive } from "cmdk";
import { mergeProps } from "@base-ui/react/merge-props";
import cn from "@/lib/cn";

interface FacetedCommandItemProps extends React.ComponentProps<typeof CommandPrimitive.Item> {}

export default function FacetedCommandItem({
  className,
  onPointerDownCapture,
  onMouseDown,
  onSelect,
  ...props
}: FacetedCommandItemProps) {
  return (
    <CommandPrimitive.Item
      className={cn(
        "group/command-item relative flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 data-[selected=true]:bg-muted data-[selected=true]:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-[selected=true]:*:[svg]:text-foreground",
        className,
      )}
      {...mergeProps<"div">(
        {
          onPointerDownCapture(event) {
            event.preventDefault();
            if (event.pointerType === "touch") return;
            event.currentTarget
              .closest("[cmdk-root]")
              ?.querySelector<HTMLInputElement>("[cmdk-input]")
              ?.focus();
          },
          onMouseDown(event) {
            event.preventDefault();
          },
        },
        { onPointerDownCapture, onMouseDown },
      )}
      onSelect={onSelect}
      {...props}
    />
  );
}
