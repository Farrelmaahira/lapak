import cleanText from "@/lib/clean-text";
import { prisma } from "@/lib/prisma";
import type { Prisma } from "../../../../generated/prisma/client";
import { MAX_CHAT_TITLE } from "../schema";
import type { SavedTurn } from "../types";

export default async function saveTurn(
  userId: string,
  chatId: string,
  { question, attachment, answer, parts, isVerified }: Omit<SavedTurn, "id">,
): Promise<void> {
  const title = cleanText(question).slice(0, MAX_CHAT_TITLE).toWellFormed().trim();
  const updatedAt = new Date();
  await prisma.$transaction([
    prisma.chat.upsert({
      where: { userId_id: { userId, id: chatId } },
      create: { userId, id: chatId, title, updatedAt },
      update: { updatedAt },
    }),
    prisma.chatTurn.create({
      data: {
        userId,
        chatId,
        question,
        attachment,
        answer,
        parts: parts as unknown as Prisma.InputJsonValue,
        isVerified,
      },
    }),
  ]);
}
