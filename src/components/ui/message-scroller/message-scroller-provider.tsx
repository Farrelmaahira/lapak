"use client";

import * as React from "react";
import { MessageScroller as MessageScrollerPrimitive } from "@shadcn/react/message-scroller";

interface MessageScrollerProviderProps extends React.ComponentProps<
  typeof MessageScrollerPrimitive.Provider
> {}

export default function MessageScrollerProvider(props: MessageScrollerProviderProps) {
  return <MessageScrollerPrimitive.Provider {...props} />;
}
