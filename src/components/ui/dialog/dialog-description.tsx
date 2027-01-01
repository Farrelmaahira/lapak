"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import cn from "@/lib/cn";

interface DialogDescriptionProps extends DialogPrimitive.Description.Props {}

export default function DialogDescription({ className, ...props }: DialogDescriptionProps) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn(
        "text-[0.9375rem] text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
        className,
      )}
      {...props}
    />
  );
}
