import * as React from "react";
import cn from "@/lib/cn";

interface FrameFooterProps extends React.ComponentProps<"footer"> {}

export default function FrameFooter({ className, ...props }: FrameFooterProps) {
  return (
    <footer
      className={cn("flex flex-col gap-1 px-5 py-4", className)}
      data-slot="frame-panel-footer"
      {...props}
    />
  );
}
