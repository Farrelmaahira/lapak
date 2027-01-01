import * as React from "react";
import cn from "@/lib/cn";

interface MessageGroupProps extends React.ComponentProps<"div"> {}

export default function MessageGroup({ className, ...props }: MessageGroupProps) {
  return (
    <div
      data-slot="message-group"
      className={cn("flex min-w-0 flex-col gap-2", className)}
      {...props}
    />
  );
}
