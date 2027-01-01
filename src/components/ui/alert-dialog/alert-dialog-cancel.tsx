"use client";

import * as React from "react";
import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";
import Button from "@/components/ui/button/button";
import cn from "@/lib/cn";

interface AlertDialogCancelProps
  extends
    AlertDialogPrimitive.Close.Props,
    Pick<React.ComponentProps<typeof Button>, "variant" | "size"> {}

export default function AlertDialogCancel({
  className,
  variant = "outline",
  size = "default",
  ...props
}: AlertDialogCancelProps) {
  return (
    <AlertDialogPrimitive.Close
      data-slot="alert-dialog-cancel"
      className={cn(className)}
      render={<Button variant={variant} size={size} />}
      {...props}
    />
  );
}
