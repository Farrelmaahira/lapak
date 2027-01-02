import SectionCard from "@/components/molecules/section-card";
import TableSkeleton from "@/components/molecules/table-skeleton";
import Skeleton from "@/components/ui/skeleton/skeleton";

export default function HomeSalesSkeleton() {
  return (
    <div
      role="status"
      aria-label="Memuat jualan"
      className="flex flex-col gap-6"
    >
      <SectionCard
        title="Omzet harian"
        isActionWide
        action={
          <Skeleton className="h-11 w-60 rounded-full @max-xl/card-header:w-full" />
        }
      >
        <Skeleton className="h-[260px] rounded-2xl sm:h-[320px]" />
      </SectionCard>
      <h2 className="text-xl font-semibold">Transaksi terbaru</h2>
      <TableSkeleton rows={3} />
    </div>
  );
}
