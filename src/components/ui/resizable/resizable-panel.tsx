"use client";

import * as ResizablePrimitive from "react-resizable-panels";

interface ResizablePanelProps extends ResizablePrimitive.PanelProps {}

export default function ResizablePanel({ ...props }: ResizablePanelProps) {
  return <ResizablePrimitive.Panel data-slot="resizable-panel" {...props} />;
}
