import { notFound } from "next/navigation";
import getSession from "@/lib/auth/get-session";
import { chatIdSchema } from "../schema";
import getSavedChat from "../server/get-saved-chat";
import BendaharaProvider from "./bendahara-provider";
import ChatHeader from "./chat-header";
import ChatPanel from "./chat-panel";

interface ChatRoomProps {
  params: Promise<{ id: string }>;
}

export default async function ChatRoom({ params }: ChatRoomProps) {
  const { data: id } = chatIdSchema.safeParse((await params).id);
  const session = await getSession();
  if (!id || !session) notFound();
  const chat = await getSavedChat(session.user.id, id);
  return (
    <>
      <ChatHeader id={id} title={chat.title} />
      <BendaharaProvider key={id} chat={chat}>
        <ChatPanel />
      </BendaharaProvider>
    </>
  );
}
