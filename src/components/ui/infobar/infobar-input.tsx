"use client";

import * as React from "react";
import Input from "@/components/ui/input/input";
import cn from "@/lib/cn";

interface InfobarInputProps extends React.ComponentProps<typeof Input> {}

export default function InfobarInput({ className, ...props }: InfobarInputProps) {
  return (
    <Input
      data-slot="infobar-input"
      data-infobar="input"
      className={cn("bg-background h-8 w-full shadow-none", className)}
      {...props}
    />
  );
}
