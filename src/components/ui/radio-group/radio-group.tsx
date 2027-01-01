"use client";

import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import cn from "@/lib/cn";

interface RadioGroupProps extends RadioGroupPrimitive.Props {}

export default function RadioGroup({ className, ...props }: RadioGroupProps) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      className={cn("grid w-full gap-2", className)}
      {...props}
    />
  );
}
