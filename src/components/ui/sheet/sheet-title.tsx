"use client";

import { Dialog as SheetPrimitive } from "@base-ui/react/dialog";
import cn from "@/lib/cn";

interface SheetTitleProps extends SheetPrimitive.Title.Props {}

export default function SheetTitle({ className, ...props }: SheetTitleProps) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn("text-base font-medium text-foreground", className)}
      {...props}
    />
  );
}
