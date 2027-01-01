"use client";

import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import cn from "@/lib/cn";

interface ToastTitleProps extends ToastPrimitive.Title.Props {}

export default function ToastTitle({ className, ...props }: ToastTitleProps) {
  return (
    <ToastPrimitive.Title
      data-slot="toast-title"
      className={cn("text-sm font-medium", className)}
      {...props}
    />
  );
}
