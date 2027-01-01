import * as React from "react";
import cn from "@/lib/cn";

interface AlertActionProps extends React.ComponentProps<"div"> {}

export default function AlertAction({ className, ...props }: AlertActionProps) {
  return (
    <div data-slot="alert-action" className={cn("absolute top-2 right-2", className)} {...props} />
  );
}
