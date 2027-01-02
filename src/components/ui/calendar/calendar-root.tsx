import * as React from "react";
import cn from "@/lib/cn";

interface CalendarRootProps extends React.ComponentProps<"div"> {
  rootRef?: React.Ref<HTMLDivElement>;
}

export default function CalendarRoot({
  className,
  rootRef,
  ...props
}: CalendarRootProps) {
  return (
    <div
      data-slot="calendar"
      ref={rootRef}
      className={cn(className)}
      {...props}
    />
  );
}
