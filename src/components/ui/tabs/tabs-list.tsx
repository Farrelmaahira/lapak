"use client";

import { type VariantProps } from "class-variance-authority";
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import cn from "@/lib/cn";
import tabsListVariants from "./tabs-list-variants";

interface TabsListProps extends TabsPrimitive.List.Props, VariantProps<typeof tabsListVariants> {}

export default function TabsList({ className, variant = "default", ...props }: TabsListProps) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    />
  );
}
