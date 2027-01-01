"use client";

import * as React from "react";
import TooltipProvider from "@/components/ui/tooltip/tooltip-provider";
import cn from "@/lib/cn";
import InfobarContext from "./infobar-context";
import useInfobarState from "./use-infobar-state";

const INFOBAR_WIDTH = "22rem";
const INFOBAR_WIDTH_ICON = "3rem";

interface InfobarProviderProps extends React.ComponentProps<"div"> {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export default function InfobarProvider({
  defaultOpen = true,
  open,
  onOpenChange,
  className,
  style,
  children,
  ...props
}: InfobarProviderProps) {
  const contextValue = useInfobarState({ defaultOpen, open, onOpenChange });

  return (
    <InfobarContext.Provider value={contextValue}>
      <TooltipProvider delay={0}>
        <div
          data-slot="infobar-wrapper"
          style={
            {
              "--infobar-width": INFOBAR_WIDTH,
              "--infobar-width-icon": INFOBAR_WIDTH_ICON,
              ...style,
            } as React.CSSProperties
          }
          className={cn("group/infobar-wrapper flex flex-1 w-full", className)}
          {...props}
        >
          {children}
        </div>
      </TooltipProvider>
    </InfobarContext.Provider>
  );
}
