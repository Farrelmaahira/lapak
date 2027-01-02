import Skeleton from "@/components/ui/skeleton/skeleton";

export default function TaskListSkeleton() {
  return (
    <div
      role="status"
      aria-label="Memuat tugas"
      className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3"
    >
      <Skeleton className="h-[15.75rem] md:h-[13.5rem] lg:h-[18.1rem] rounded-3xl bg-card" />
      <Skeleton className="h-[15.75rem] md:h-[13.5rem] lg:h-[18.1rem] rounded-3xl bg-card" />
      <Skeleton className="h-[15.75rem] md:h-[13.5rem] lg:h-[18.1rem] rounded-3xl bg-card" />
    </div>
  );
}
