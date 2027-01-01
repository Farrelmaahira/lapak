import * as React from "react";
import Separator from "@/components/ui/separator/separator";
import cn from "@/lib/cn";

interface ItemSeparatorProps extends React.ComponentProps<typeof Separator> {}

export default function ItemSeparator({ className, ...props }: ItemSeparatorProps) {
  return (
    <Separator
      data-slot="item-separator"
      orientation="horizontal"
      className={cn("my-2", className)}
      {...props}
    />
  );
}
