import SectionCard from "@/components/molecules/section-card";
import Skeleton from "@/components/ui/skeleton/skeleton";

export default function ReportSkeleton() {
  return (
    <div role="status" aria-label="Memuat laporan" className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Skeleton className="h-11 w-80 max-w-full rounded-full bg-card" />
        <div className="flex flex-wrap gap-3 max-sm:w-full">
          <Skeleton className="h-11 w-48 rounded-full bg-card max-sm:w-full" />
          <Skeleton className="h-11 w-60 rounded-full bg-card max-sm:w-full" />
        </div>
      </div>
      <SectionCard title="Rekap bulanan" description="Omzet per bulan dibanding tahun lalu">
        <Skeleton className="h-[260px] rounded-2xl sm:h-[320px]" />
      </SectionCard>
      <SectionCard title="Cara bayar" description="Omzet per bulan menurut cara pelanggan membayar">
        <Skeleton className="h-[260px] rounded-2xl sm:h-[320px]" />
      </SectionCard>
    </div>
  );
}
