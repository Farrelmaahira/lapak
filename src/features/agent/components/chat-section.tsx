import getSession from "@/lib/auth/get-session";
import getChats from "../server/chats.service";
import ChatList from "./chat-list";

export default async function ChatSection() {
  const session = await getSession();
  return <ChatList chats={session ? await getChats(session.user.id) : []} />;
}
