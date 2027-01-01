"use client";

import { Combobox as ComboboxPrimitive } from "@base-ui/react";
import InputGroup from "@/components/ui/input-group/input-group";
import cn from "@/lib/cn";
import InputGroupInput from "@/components/ui/input-group/input-group-input";
import InputGroupAddon from "@/components/ui/input-group/input-group-addon";
import InputGroupButton from "@/components/ui/input-group/input-group-button";
import ComboboxTrigger from "./combobox-trigger";
import ComboboxClear from "./combobox-clear";

interface ComboboxInputProps extends ComboboxPrimitive.Input.Props {
  showTrigger?: boolean;
  showClear?: boolean;
}

export default function ComboboxInput({
  className,
  children,
  disabled = false,
  showTrigger = true,
  showClear = false,
  ...props
}: ComboboxInputProps) {
  return (
    <InputGroup className={cn("w-auto", className)}>
      <ComboboxPrimitive.Input render={<InputGroupInput disabled={disabled} />} {...props} />
      <InputGroupAddon align="inline-end">
        {showTrigger && (
          <InputGroupButton
            size="icon-xs"
            variant="ghost"
            aria-label="Buka daftar"
            render={<ComboboxTrigger />}
            data-slot="input-group-button"
            className="group-has-data-[slot=combobox-clear]/input-group:hidden data-pressed:bg-transparent"
            disabled={disabled}
          />
        )}
        {showClear && <ComboboxClear disabled={disabled} />}
      </InputGroupAddon>
      {children}
    </InputGroup>
  );
}
