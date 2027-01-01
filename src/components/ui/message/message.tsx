import * as React from "react";
import cn from "@/lib/cn";

interface MessageProps extends React.ComponentProps<"div"> {
  align?: "start" | "end";
}

export default function Message({ className, align = "start", ...props }: MessageProps) {
  return (
    <div
      data-slot="message"
      data-align={align}
      className={cn(
        "group/message relative flex w-full min-w-0 gap-2 text-sm data-[align=end]:flex-row-reverse",
        className,
      )}
      {...props}
    />
  );
}
