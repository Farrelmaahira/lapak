"use client";

import { type VariantProps } from "class-variance-authority";
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import cn from "@/lib/cn";
import toggleVariants from "./toggle-variants";

interface ToggleProps extends TogglePrimitive.Props, VariantProps<typeof toggleVariants> {}

export default function Toggle({
  className,
  variant = "default",
  size = "default",
  ...props
}: ToggleProps) {
  return (
    <TogglePrimitive
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size, className }))}
      {...props}
    />
  );
}
