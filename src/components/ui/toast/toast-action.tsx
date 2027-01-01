"use client";

import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import Button from "@/components/ui/button/button";
import cn from "@/lib/cn";

interface ToastActionProps extends ToastPrimitive.Action.Props {}

export default function ToastAction({
  className,
  render = <Button variant="outline" size="sm" />,
  ...props
}: ToastActionProps) {
  return (
    <ToastPrimitive.Action
      data-slot="toast-action"
      render={render}
      className={cn("shrink-0", className)}
      {...props}
    />
  );
}
