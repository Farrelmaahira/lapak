"use client";

import * as React from "react";
import { type VariantProps } from "class-variance-authority";
import toggleVariants from "@/components/ui/toggle/toggle-variants";

const ToggleGroupContext = React.createContext<
  VariantProps<typeof toggleVariants> & {
    spacing?: number;
    orientation?: "horizontal" | "vertical";
  }
>({
  size: "default",
  variant: "default",
  spacing: 2,
  orientation: "horizontal",
});

export default ToggleGroupContext;
