"use client";

import { Dialog as SheetPrimitive } from "@base-ui/react/dialog";

interface SheetCloseProps extends SheetPrimitive.Close.Props {}

export default function SheetClose({ ...props }: SheetCloseProps) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />;
}
