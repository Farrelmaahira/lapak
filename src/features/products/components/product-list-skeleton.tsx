import SectionCard from "@/components/molecules/section-card";
import TableSkeleton from "@/components/molecules/table-skeleton";
import Skeleton from "@/components/ui/skeleton/skeleton";

export default function ProductListSkeleton() {
  return (
    <div role="status" aria-label="Memuat dagangan" className="flex flex-col gap-6">
      <TableSkeleton rowClassName="h-[4.3rem]" hasPagination />
      <SectionCard title="Paling laku" description="5 dagangan dengan omzet terbesar">
        <Skeleton className="h-[368px] rounded-2xl" />
      </SectionCard>
    </div>
  );
}
