import Skeleton from "@/components/ui/skeleton/skeleton";

export default function ImportSkeleton() {
  return (
    <div role="status" aria-label="Memuat halaman impor" className="w-full max-w-3xl">
      <Skeleton className="mb-7 h-11" />
      <Skeleton className="mb-5 h-8 w-56" />
      <Skeleton className="h-64 rounded-3xl" />
    </div>
  );
}
