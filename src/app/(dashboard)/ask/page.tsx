import type { Metadata } from "next";
import PageTemplate from "@/components/templates/page-template";
import ChatPanel from "@/features/agent/components/chat-panel";
import getAnswers from "@/features/agent/server/answers.service";

export const metadata: Metadata = { title: "Tanya LAPAK" };

export default async function AskPage() {
  return (
    <PageTemplate page="ask">
      <ChatPanel answers={await getAnswers()} />
    </PageTemplate>
  );
}
