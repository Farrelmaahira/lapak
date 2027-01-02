import Skeleton from "@/components/ui/skeleton/skeleton";

export default function HomeStatsSkeleton() {
  return (
    <div
      role="status"
      aria-label="Memuat ringkasan"
      className="grid gap-6 md:grid-cols-2 xl:grid-cols-4"
    >
      <Skeleton className="h-32 rounded-3xl bg-card md:h-[9.8rem]" />
      <Skeleton className="h-32 rounded-3xl bg-card md:h-[9.8rem]" />
      <Skeleton className="h-32 rounded-3xl bg-card md:h-[9.8rem]" />
      <Skeleton className="h-32 rounded-3xl bg-card md:h-[9.8rem]" />
    </div>
  );
}
