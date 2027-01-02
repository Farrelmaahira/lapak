import SectionCard from "@/components/molecules/section-card";
import Skeleton from "@/components/ui/skeleton/skeleton";

export default function TaxSkeleton() {
  return (
    <div
      role="status"
      aria-label="Memuat pajak"
      className="flex flex-col gap-6"
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <Skeleton className="h-[12.5rem] rounded-3xl bg-card" />
        <Skeleton className="h-[12.5rem] rounded-3xl bg-card" />
      </div>
      <SectionCard
        title="Omzet terkumpul tahun ini"
        description="PPh Final mulai dihitung setelah garis omzet melewati batas"
      >
        <Skeleton className="h-[260px] rounded-2xl sm:h-[320px]" />
      </SectionCard>
      <div className="grid gap-6 lg:grid-cols-2">
        <Skeleton className="h-[22rem] rounded-3xl bg-card md:h-[20.5rem]" />
        <Skeleton className="h-[22rem] rounded-3xl bg-card md:h-[20.5rem]" />
      </div>
      <Skeleton className="h-[19.75rem] rounded-3xl bg-card md:h-[18.25rem]" />
    </div>
  );
}
