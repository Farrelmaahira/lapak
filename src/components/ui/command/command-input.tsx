"use client";

import * as React from "react";
import { Command as CommandPrimitive } from "cmdk";
import { IconSearch } from "@tabler/icons-react";
import InputGroup from "@/components/ui/input-group/input-group";
import cn from "@/lib/cn";
import InputGroupAddon from "@/components/ui/input-group/input-group-addon";

interface CommandInputProps extends React.ComponentProps<typeof CommandPrimitive.Input> {}

export default function CommandInput({ className, ...props }: CommandInputProps) {
  return (
    <div data-slot="command-input-wrapper">
      <InputGroup className="h-11! rounded-full! bevel-pressed has-focus-visible:border-ring has-focus-visible:ring-3 has-focus-visible:ring-ring/50 *:data-[slot=input-group-addon]:pl-3.5!">
        <CommandPrimitive.Input
          data-slot="command-input"
          className={cn(
            "w-full px-2 text-base outline-hidden disabled:cursor-not-allowed disabled:opacity-50",
            className,
          )}
          {...props}
        />
        <InputGroupAddon>
          <IconSearch className="size-4 shrink-0 opacity-50" />
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}
