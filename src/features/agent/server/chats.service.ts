import { prisma } from "@/lib/prisma";
import type { ChatSummary } from "../types";

const MAX_CHATS = 200;

export default async function getChats(userId: string): Promise<ChatSummary[]> {
  const chats = await prisma.chat.findMany({
    where: { userId },
    orderBy: { updatedAt: "desc" },
    take: MAX_CHATS,
    select: { id: true, title: true, updatedAt: true },
  });
  return chats.map((chat) => ({
    ...chat,
    updatedAt: chat.updatedAt.toISOString(),
  }));
}
