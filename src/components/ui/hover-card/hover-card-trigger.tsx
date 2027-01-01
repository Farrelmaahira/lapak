"use client";

import { PreviewCard as PreviewCardPrimitive } from "@base-ui/react/preview-card";

interface HoverCardTriggerProps extends PreviewCardPrimitive.Trigger.Props {}

export default function HoverCardTrigger({ ...props }: HoverCardTriggerProps) {
  return <PreviewCardPrimitive.Trigger data-slot="hover-card-trigger" {...props} />;
}
