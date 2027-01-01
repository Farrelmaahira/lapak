"use client";

import { Dialog as SheetPrimitive } from "@base-ui/react/dialog";

interface SheetPortalProps extends SheetPrimitive.Portal.Props {}

export default function SheetPortal({ ...props }: SheetPortalProps) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />;
}
