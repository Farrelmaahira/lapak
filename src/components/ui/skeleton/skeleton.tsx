import cn from "@/lib/cn";

interface SkeletonProps extends React.ComponentProps<"div"> {}

export default function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-pulse rounded-md bg-muted", className)}
      {...props}
    />
  );
}
