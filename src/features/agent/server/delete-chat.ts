import ApiError from "@/lib/api/api-error";
import { prisma } from "@/lib/prisma";

export default async function deleteChat(
  userId: string,
  chatId: string,
): Promise<void> {
  const { count } = await prisma.chat.deleteMany({
    where: { userId, id: chatId },
  });
  if (count === 0) throw new ApiError(404, "Obrolan ini sudah tidak ada");
}
