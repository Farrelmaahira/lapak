import Card from "@/components/ui/card/card";
import Skeleton from "@/components/ui/skeleton/skeleton";

export default function ChatListSkeleton() {
  return (
    <Card role="status" aria-label="Memuat obrolan" className="gap-1 p-2">
      <Skeleton className="h-[5.25rem] rounded-2xl sm:h-14" />
      <Skeleton className="h-[5.25rem] rounded-2xl sm:h-14" />
      <Skeleton className="h-[5.25rem] rounded-2xl sm:h-14" />
    </Card>
  );
}
