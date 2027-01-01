import Skeleton from "@/components/ui/skeleton/skeleton";

export default function Loading() {
  return (
    <div role="status" aria-label="Memuat" className="flex flex-col gap-6 px-4 pt-2 pb-6 md:px-6">
      <Skeleton className="h-16 w-72 max-w-full rounded-2xl" />
      <Skeleton className="h-80 rounded-3xl" />
    </div>
  );
}
