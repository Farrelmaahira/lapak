import TableSkeleton from "@/components/molecules/table-skeleton";
import Skeleton from "@/components/ui/skeleton/skeleton";

export default function DecisionHistorySkeleton() {
  return (
    <div
      role="status"
      aria-label="Memuat riwayat"
      className="flex flex-col gap-6"
    >
      <Skeleton className="h-11 w-80 max-w-full rounded-full bg-card" />
      <TableSkeleton />
    </div>
  );
}
