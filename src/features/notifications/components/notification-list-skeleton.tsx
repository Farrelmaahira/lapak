import Card from "@/components/ui/card/card";
import Skeleton from "@/components/ui/skeleton/skeleton";

export default function NotificationListSkeleton() {
  return (
    <Card role="status" aria-label="Memuat notifikasi" className="gap-1 p-2">
      <Skeleton className="h-28 rounded-2xl sm:h-17" />
      <Skeleton className="h-28 rounded-2xl sm:h-17" />
      <Skeleton className="h-28 rounded-2xl sm:h-17" />
    </Card>
  );
}
