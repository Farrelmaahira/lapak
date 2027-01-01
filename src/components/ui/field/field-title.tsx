"use client";

import cn from "@/lib/cn";

interface FieldTitleProps extends React.ComponentProps<"div"> {}

export default function FieldTitle({ className, ...props }: FieldTitleProps) {
  return (
    <div
      data-slot="field-label"
      className={cn(
        "flex w-fit items-center gap-2 text-sm font-medium group-data-[disabled=true]/field:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
