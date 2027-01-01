"use client";

import * as React from "react";
import cn from "@/lib/cn";
import Skeleton from "@/components/ui/skeleton/skeleton";

interface InfobarMenuSkeletonProps extends React.ComponentProps<"div"> {
  showIcon?: boolean;
}

export default function InfobarMenuSkeleton({
  className,
  showIcon = false,
  ...props
}: InfobarMenuSkeletonProps) {
  const [width] = React.useState(() => {
    return `${Math.floor(Math.random() * 40) + 50}%`;
  });

  return (
    <div
      data-slot="infobar-menu-skeleton"
      data-infobar="menu-skeleton"
      className={cn("flex h-8 items-center gap-2 rounded-md px-2", className)}
      {...props}
    >
      {showIcon && <Skeleton className="size-4 rounded-md" data-infobar="menu-skeleton-icon" />}
      <Skeleton
        className="h-4 max-w-(--skeleton-width) flex-1"
        data-infobar="menu-skeleton-text"
        style={
          {
            "--skeleton-width": width,
          } as React.CSSProperties
        }
      />
    </div>
  );
}
