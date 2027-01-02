import SectionCard from "@/components/molecules/section-card";
import TableSkeleton from "@/components/molecules/table-skeleton";
import Skeleton from "@/components/ui/skeleton/skeleton";

export default function SalesSkeleton() {
  return (
    <div
      role="status"
      aria-label="Memuat jualan"
      className="flex flex-col gap-6"
    >
      <div className="grid gap-6 md:grid-cols-3">
        <Skeleton className="h-32 rounded-3xl bg-card md:h-[9.8rem]" />
        <Skeleton className="h-32 rounded-3xl bg-card md:h-[9.8rem]" />
        <Skeleton className="h-32 rounded-3xl bg-card md:h-[9.8rem]" />
      </div>
      <SectionCard
        title="Rekap bulanan"
        description="Omzet per bulan dibanding tahun lalu"
      >
        <Skeleton className="h-[260px] rounded-2xl sm:h-[320px]" />
      </SectionCard>
      <SectionCard
        title="Cara bayar"
        description="Omzet per bulan menurut cara pelanggan membayar"
      >
        <Skeleton className="h-[260px] rounded-2xl sm:h-[320px]" />
      </SectionCard>
      <h2 className="text-xl font-semibold">Transaksi terbaru</h2>
      <TableSkeleton hasPagination />
    </div>
  );
}
