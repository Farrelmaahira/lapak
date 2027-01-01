import * as React from "react";
import Button from "@/components/ui/button/button";
import cn from "@/lib/cn";

interface AttachmentActionProps extends React.ComponentProps<typeof Button> {}

export default function AttachmentAction({
  className,
  variant,
  size = "icon-xs",
  ...props
}: AttachmentActionProps) {
  return (
    <Button
      data-slot="attachment-action"
      variant={variant ?? "ghost"}
      size={size}
      className={cn(className)}
      {...props}
    />
  );
}
