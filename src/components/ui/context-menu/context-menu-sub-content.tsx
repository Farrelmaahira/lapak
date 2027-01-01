"use client";

import * as React from "react";
import ContextMenuContent from "./context-menu-content";

interface ContextMenuSubContentProps extends React.ComponentProps<typeof ContextMenuContent> {}

export default function ContextMenuSubContent({ ...props }: ContextMenuSubContentProps) {
  return (
    <ContextMenuContent
      data-slot="context-menu-sub-content"
      className="shadow-lg"
      side="right"
      {...props}
    />
  );
}
