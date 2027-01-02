import TableSkeleton from "@/components/molecules/table-skeleton";
import Skeleton from "@/components/ui/skeleton/skeleton";

export default function SptSkeleton() {
  return (
    <div
      role="status"
      aria-label="Memuat draf SPT"
      className="flex flex-col gap-6"
    >
      <div className="grid gap-6 xl:grid-cols-2">
        <Skeleton className="h-[27.5rem] rounded-3xl bg-card md:h-[26.75rem] xl:h-[30rem]" />
        <Skeleton className="h-[34.5rem] rounded-3xl bg-card md:h-[30rem]" />
      </div>
      <h2 className="text-xl font-semibold">Rincian per bulan</h2>
      <TableSkeleton hasPagination />
    </div>
  );
}
