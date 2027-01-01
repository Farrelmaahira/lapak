"use client";

import * as React from "react";
import cn from "@/lib/cn";

interface InfobarInsetProps extends React.ComponentProps<"main"> {}

export default function InfobarInset({ className, ...props }: InfobarInsetProps) {
  return (
    <main
      data-slot="infobar-inset"
      className={cn(
        "bg-background relative flex w-full flex-1 flex-col",
        "md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2",
        className,
      )}
      {...props}
    />
  );
}
