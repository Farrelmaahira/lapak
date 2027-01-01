"use client";

import cn from "@/lib/cn";

interface FieldContentProps extends React.ComponentProps<"div"> {}

export default function FieldContent({ className, ...props }: FieldContentProps) {
  return (
    <div
      data-slot="field-content"
      className={cn("group/field-content flex flex-1 flex-col gap-0.5 leading-snug", className)}
      {...props}
    />
  );
}
