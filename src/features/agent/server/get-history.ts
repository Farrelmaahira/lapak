import { prisma } from "@/lib/prisma";
import type { ChatTurn } from "../types";

const MAX_TURNS = 4;

export default async function getHistory(
  userId: string,
  chatId: string,
): Promise<ChatTurn[]> {
  const turns = await prisma.chatTurn.findMany({
    where: { userId, chatId, isVerified: true },
    orderBy: { id: "desc" },
    take: MAX_TURNS,
    select: { question: true, attachment: true, answer: true },
  });
  return turns
    .reverse()
    .map((turn) => ({ ...turn, attachment: turn.attachment ?? undefined }));
}
