"use client";

import { Dialog as SheetPrimitive } from "@base-ui/react/dialog";

interface SheetProps extends SheetPrimitive.Root.Props {}

export default function Sheet({ ...props }: SheetProps) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />;
}
