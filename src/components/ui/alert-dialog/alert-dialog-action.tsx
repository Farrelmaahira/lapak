"use client";

import * as React from "react";
import Button from "@/components/ui/button/button";
import cn from "@/lib/cn";

interface AlertDialogActionProps extends React.ComponentProps<typeof Button> {}

export default function AlertDialogAction({ className, ...props }: AlertDialogActionProps) {
  return <Button data-slot="alert-dialog-action" className={cn(className)} {...props} />;
}
