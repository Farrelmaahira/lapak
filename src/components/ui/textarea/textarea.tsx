import * as React from "react";
import inputVariants from "@/components/ui/input/input-variants";
import cn from "@/lib/cn";

interface TextareaProps extends React.ComponentProps<"textarea"> {}

export default function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(inputVariants(), "flex field-sizing-content min-h-16 py-2.5", className)}
      {...props}
    />
  );
}
