"use client";

import * as React from "react";
import Dialog from "@/components/ui/dialog/dialog";
import DialogHeader from "@/components/ui/dialog/dialog-header";
import DialogTitle from "@/components/ui/dialog/dialog-title";
import DialogDescription from "@/components/ui/dialog/dialog-description";
import DialogContent from "@/components/ui/dialog/dialog-content";
import cn from "@/lib/cn";

interface CommandDialogProps extends Omit<React.ComponentProps<typeof Dialog>, "children"> {
  title?: string;
  description?: string;
  className?: string;
  showCloseButton?: boolean;
  children: React.ReactNode;
}

export default function CommandDialog({
  title = "Command Palette",
  description = "Search for a command to run...",
  children,
  className,
  showCloseButton = false,
  ...props
}: CommandDialogProps) {
  return (
    <Dialog {...props}>
      <DialogContent
        className={cn("top-1/3 translate-y-0 overflow-hidden p-0", className)}
        showCloseButton={showCloseButton}
      >
        <DialogHeader className="sr-only">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
}
