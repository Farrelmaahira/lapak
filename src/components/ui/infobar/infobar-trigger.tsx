"use client";

import * as React from "react";
import Button from "@/components/ui/button/button";
import cn from "@/lib/cn";
import Icons from "@/components/icons";
import useInfobar from "./use-infobar";

interface InfobarTriggerProps extends React.ComponentProps<typeof Button> {}

export default function InfobarTrigger({ className, onClick, ...props }: InfobarTriggerProps) {
  const { toggleInfobar } = useInfobar();

  return (
    <Button
      data-infobar="trigger"
      data-slot="infobar-trigger"
      variant="ghost"
      size="icon"
      className={cn("size-7", className)}
      aria-label="Close info panel"
      onClick={(event) => {
        onClick?.(event);
        toggleInfobar();
      }}
      {...props}
    >
      <Icons.chevronsRight className="size-4" />
    </Button>
  );
}
