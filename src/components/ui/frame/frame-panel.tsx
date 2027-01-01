import * as React from "react";
import cn from "@/lib/cn";

interface FramePanelProps extends React.ComponentProps<"div"> {}

export default function FramePanel({ className, ...props }: FramePanelProps) {
  return (
    <div
      className={cn(
        "bg-background relative rounded-xl border bg-clip-padding p-5 shadow-xs before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-xl)-1px)] before:shadow-[0_1px_--theme(--color-black/4%)] dark:bg-clip-border dark:before:shadow-[0_-1px_--theme(--color-white/8%)]",
        className,
      )}
      data-slot="frame-panel"
      {...props}
    />
  );
}
