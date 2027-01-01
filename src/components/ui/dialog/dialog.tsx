"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";

interface DialogProps extends DialogPrimitive.Root.Props {}

export default function Dialog({ ...props }: DialogProps) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}
