import SectionCard from "@/components/molecules/section-card";
import Skeleton from "@/components/ui/skeleton/skeleton";

export default function SecuritySkeleton() {
  return (
    <SectionCard title="Keamanan akun" description="Cara kamu masuk ke lapak">
      <div
        role="status"
        aria-label="Memuat keamanan akun"
        className="flex flex-col gap-8"
      >
        <Skeleton className="h-20 rounded-2xl max-sm:h-56" />
        <Skeleton className="h-13 rounded-2xl max-sm:h-36" />
      </div>
    </SectionCard>
  );
}
