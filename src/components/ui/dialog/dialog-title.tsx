"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import cn from "@/lib/cn";

interface DialogTitleProps extends DialogPrimitive.Title.Props {}

export default function DialogTitle({ className, ...props }: DialogTitleProps) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("text-lg leading-snug font-medium", className)}
      {...props}
    />
  );
}
