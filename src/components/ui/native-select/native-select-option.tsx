import * as React from "react";
import cn from "@/lib/cn";

interface NativeSelectOptionProps extends React.ComponentProps<"option"> {}

export default function NativeSelectOption({ className, ...props }: NativeSelectOptionProps) {
  return (
    <option
      data-slot="native-select-option"
      className={cn("bg-[Canvas] text-[CanvasText]", className)}
      {...props}
    />
  );
}
