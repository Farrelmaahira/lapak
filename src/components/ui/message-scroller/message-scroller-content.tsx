"use client";

import * as React from "react";
import { MessageScroller as MessageScrollerPrimitive } from "@shadcn/react/message-scroller";
import cn from "@/lib/cn";

interface MessageScrollerContentProps extends React.ComponentProps<
  typeof MessageScrollerPrimitive.Content
> {}

export default function MessageScrollerContent({
  className,
  ...props
}: MessageScrollerContentProps) {
  return (
    <MessageScrollerPrimitive.Content
      data-slot="message-scroller-content"
      className={cn("flex h-max min-h-full flex-col gap-6 p-px", className)}
      {...props}
    />
  );
}
