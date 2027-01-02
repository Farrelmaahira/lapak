import Card from "@/components/ui/card/card";
import Skeleton from "@/components/ui/skeleton/skeleton";

export default function ChatRoomSkeleton() {
  return (
    <div
      role="status"
      aria-label="Memuat obrolan"
      className="flex flex-1 flex-col gap-3"
    >
      <div className="flex min-h-11 items-center gap-2">
        <Skeleton className="size-10 rounded-full" />
        <Skeleton className="h-6 w-48" />
      </div>
      <Card className="h-[calc(100svh-10rem)] min-h-80 px-4">
        <Skeleton className="h-11 w-3/5 self-end rounded-3xl" />
        <Skeleton className="h-24 w-4/5 rounded-3xl" />
        <Skeleton className="mt-auto h-11 rounded-3xl" />
      </Card>
    </div>
  );
}
