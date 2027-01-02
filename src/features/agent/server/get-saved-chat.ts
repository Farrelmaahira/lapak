import restoreChat from "../domain/restore-chat";
import type { SavedChat } from "../types";
import getPendingTasks from "./agent.service";
import getChat from "./get-chat";
import getDecisions from "./decisions.service";

export default async function getSavedChat(
  userId: string,
  id: string,
): Promise<SavedChat> {
  const [chat, pending, decisions] = await Promise.all([
    getChat(userId, id),
    getPendingTasks(),
    getDecisions(),
  ]);
  if (!chat) return { id, messages: [], decisions: {} };
  return {
    id,
    title: chat.title,
    ...restoreChat(chat.turns, pending, decisions),
  };
}
