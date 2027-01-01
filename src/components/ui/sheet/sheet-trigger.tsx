"use client";

import { Dialog as SheetPrimitive } from "@base-ui/react/dialog";

interface SheetTriggerProps extends SheetPrimitive.Trigger.Props {}

export default function SheetTrigger({ ...props }: SheetTriggerProps) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}
