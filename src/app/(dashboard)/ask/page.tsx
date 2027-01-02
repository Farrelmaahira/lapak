import type { Metadata } from "next";
import { Suspense } from "react";
import PageTemplate from "@/components/templates/page-template";
import ChatListSkeleton from "@/features/agent/components/chat-list-skeleton";
import ChatSection from "@/features/agent/components/chat-section";
import NewChatButton from "@/features/agent/components/new-chat-button";

export const metadata: Metadata = { title: "Bendahara" };

export default function AskPage() {
  return (
    <PageTemplate page="ask" action={<NewChatButton />}>
      <Suspense fallback={<ChatListSkeleton />}>
        <ChatSection />
      </Suspense>
    </PageTemplate>
  );
}
