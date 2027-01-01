"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";

interface DialogPortalProps extends DialogPrimitive.Portal.Props {}

export default function DialogPortal({ ...props }: DialogPortalProps) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
}
