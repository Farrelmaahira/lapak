"use client";

import { Toast as ToastPrimitive } from "@base-ui/react/toast";

interface ToastProviderProps extends ToastPrimitive.Provider.Props {}

export default function ToastProvider({ ...props }: ToastProviderProps) {
  return <ToastPrimitive.Provider {...props} />;
}
