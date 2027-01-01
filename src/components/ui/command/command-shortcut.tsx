"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface CommandShortcutProps extends React.ComponentProps<"span"> {}

export default function CommandShortcut({ className, ...props }: CommandShortcutProps) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn(
        "ml-auto text-xs tracking-widest text-muted-foreground group-data-selected/command-item:text-foreground",
        className,
      )}
      {...props}
    />
  );
}
