import * as React from "react";
import cn from "@/lib/cn";

interface AttachmentContentProps extends React.ComponentProps<"div"> {}

export default function AttachmentContent({ className, ...props }: AttachmentContentProps) {
  return (
    <div
      data-slot="attachment-content"
      className={cn(
        "max-w-full min-w-0 flex-1 leading-tight group-data-[orientation=vertical]/attachment:px-1",
        className,
      )}
      {...props}
    />
  );
}
