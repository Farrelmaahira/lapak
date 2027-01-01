import * as React from "react";
import cn from "@/lib/cn";

interface NativeSelectOptGroupProps extends React.ComponentProps<"optgroup"> {}

export default function NativeSelectOptGroup({ className, ...props }: NativeSelectOptGroupProps) {
  return (
    <optgroup
      data-slot="native-select-optgroup"
      className={cn("bg-[Canvas] text-[CanvasText]", className)}
      {...props}
    />
  );
}
