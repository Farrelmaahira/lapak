"use client";

import { PreviewCard as PreviewCardPrimitive } from "@base-ui/react/preview-card";

interface HoverCardProps extends PreviewCardPrimitive.Root.Props {}

export default function HoverCard({ ...props }: HoverCardProps) {
  return <PreviewCardPrimitive.Root data-slot="hover-card" {...props} />;
}
