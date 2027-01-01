"use client";

import { Toast as ToastPrimitive } from "@base-ui/react/toast";

interface ToastPortalProps extends ToastPrimitive.Portal.Props {}

export default function ToastPortal({ ...props }: ToastPortalProps) {
  return <ToastPrimitive.Portal data-slot="toast-portal" {...props} />;
}
