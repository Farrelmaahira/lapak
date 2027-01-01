"use client";

import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import cn from "@/lib/cn";

interface ToastDescriptionProps extends ToastPrimitive.Description.Props {}

export default function ToastDescription({ className, ...props }: ToastDescriptionProps) {
  return (
    <ToastPrimitive.Description
      data-slot="toast-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}
