import { prisma } from "@/lib/prisma";
import type { SavedTurn } from "../types";

const MAX_TURNS = 100;

export default async function getChat(
  userId: string,
  chatId: string,
): Promise<{ title: string; turns: SavedTurn[] } | null> {
  const chat = await prisma.chat.findUnique({
    where: { userId_id: { userId, id: chatId } },
    select: {
      title: true,
      turns: { orderBy: { id: "desc" }, take: MAX_TURNS },
    },
  });
  if (!chat) return null;
  const turns = chat.turns
    .reverse()
    .map(({ id, question, attachment, answer, parts, isVerified }) => ({
      id: String(id),
      question,
      attachment: attachment ?? undefined,
      answer,
      parts: parts as unknown as SavedTurn["parts"],
      isVerified,
    }));
  return { title: chat.title, turns };
}
