"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import cn from "@/lib/cn";

interface TabsContentProps extends TabsPrimitive.Panel.Props {}

export default function TabsContent({ className, ...props }: TabsContentProps) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn("flex-1 text-sm outline-none", className)}
      {...props}
    />
  );
}
