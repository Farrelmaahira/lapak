"use client";

import { Dialog as SheetPrimitive } from "@base-ui/react/dialog";
import cn from "@/lib/cn";

interface SheetDescriptionProps extends SheetPrimitive.Description.Props {}

export default function SheetDescription({ className, ...props }: SheetDescriptionProps) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}
