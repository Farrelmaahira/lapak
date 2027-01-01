"use client";

import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import toast from "./toast-manager";
import ToastProvider from "./toast-provider";
import ToastPortal from "./toast-portal";
import ToastViewport from "./toast-viewport";
import ToastList from "./toast-list";

interface ToasterProps extends ToastPrimitive.Provider.Props {}

export default function Toaster({ children, toastManager = toast, ...props }: ToasterProps) {
  return (
    <ToastProvider toastManager={toastManager} {...props}>
      {children}
      <ToastPortal>
        <ToastViewport>
          <ToastList />
        </ToastViewport>
      </ToastPortal>
    </ToastProvider>
  );
}
