import Skeleton from "@/components/ui/skeleton/skeleton";

interface FieldSkeletonProps {
  hasHint?: boolean;
}

/** Ukurannya mengikuti `TextField`. */
export default function FieldSkeleton({ hasHint }: FieldSkeletonProps) {
  return (
    <div className="flex flex-col gap-2">
      <Skeleton className="h-5 w-32" />
      <Skeleton className="h-11 rounded-2xl" />
      {hasHint && <Skeleton className="mt-0.5 h-[1.2rem] w-40" />}
    </div>
  );
}
