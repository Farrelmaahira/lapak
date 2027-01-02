import type { Metadata } from "next";
import { Suspense } from "react";
import ChatRoom from "@/features/agent/components/chat-room";
import ChatRoomSkeleton from "@/features/agent/components/chat-room-skeleton";

export const metadata: Metadata = { title: "Obrolan" };

export default function ChatPage({ params }: PageProps<"/ask/[id]">) {
  return (
    <div className="flex flex-1 flex-col gap-3 px-4 pt-2 pb-6 md:px-6">
      <Suspense fallback={<ChatRoomSkeleton />}>
        <ChatRoom params={params} />
      </Suspense>
    </div>
  );
}
