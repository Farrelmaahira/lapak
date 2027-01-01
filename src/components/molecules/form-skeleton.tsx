import Skeleton from "@/components/ui/skeleton/skeleton";

interface FormSkeletonProps {
  label: string;
  children: React.ReactNode;
}

/** Kerangka form dua kolom. Isinya `FieldSkeleton`, satu untuk tiap isian. */
export default function FormSkeleton({ label, children }: FormSkeletonProps) {
  return (
    <div role="status" aria-label={label}>
      <div className="grid gap-5 md:grid-cols-2">{children}</div>
      <div className="mt-6 flex justify-end">
        <Skeleton className="h-10 w-28 rounded-full" />
      </div>
    </div>
  );
}
