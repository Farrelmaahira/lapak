import Card from "@/components/ui/card/card";
import Skeleton from "@/components/ui/skeleton/skeleton";
import cn from "@/lib/cn";

interface TableSkeletonProps {
  rows?: number;
  /** Tinggi baris, kalau isinya lebih tinggi dari badge. */
  rowClassName?: string;
  hasPagination?: boolean;
}

/** Ukurannya mengikuti `PaginatedTable`. */
export default function TableSkeleton(props: TableSkeletonProps) {
  const { rows = 5, rowClassName, hasPagination } = props;
  return (
    <Card className="gap-2 py-2">
      <div className="px-6">
        <div className="flex h-12 items-center">
          <Skeleton className="h-4 w-1/3" />
        </div>
        {Array.from({ length: rows }, (_, index) => (
          <div
            key={index}
            className={cn("flex h-[3.55rem] items-center justify-between gap-6", rowClassName)}
          >
            <Skeleton className="h-4 w-2/5" />
            <Skeleton className="h-4 w-1/4" />
          </div>
        ))}
      </div>
      {hasPagination && (
        <div className="flex items-center justify-between px-6 pb-2">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-10 w-24 rounded-full" />
        </div>
      )}
    </Card>
  );
}
