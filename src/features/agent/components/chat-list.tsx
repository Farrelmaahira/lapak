"use client";

import { useRef } from "react";
import EmptyState from "@/components/molecules/empty-state";
import Card from "@/components/ui/card/card";
import type { ChatSummary } from "../types";
import ChatItem from "./chat-item";

interface ChatListProps {
  chats: ChatSummary[];
}

export default function ChatList({ chats }: ChatListProps) {
  const listRef = useRef<HTMLUListElement>(null);
  if (chats.length === 0) {
    return (
      <EmptyState
        illustration="reading"
        title="Belum ada obrolan"
        description="Mulai obrolan baru, nanti muncul di sini."
      />
    );
  }
  return (
    <Card className="p-2">
      <ul
        ref={listRef}
        tabIndex={-1}
        aria-label="Obrolan"
        className="flex flex-col gap-1 rounded-2xl ring-ring/50 outline-none focus-visible:ring-3"
      >
        {chats.map((chat) => (
          <ChatItem key={chat.id} chat={chat} listRef={listRef} />
        ))}
      </ul>
    </Card>
  );
}
