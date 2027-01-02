import ApiError from "@/lib/api/api-error";
import { prisma } from "@/lib/prisma";

export default async function renameChat(
  userId: string,
  chatId: string,
  title: string,
): Promise<void> {
  const { count } = await prisma.chat.updateMany({
    where: { userId, id: chatId },
    data: { title },
  });
  if (count === 0) throw new ApiError(404, "Obrolan ini sudah tidak ada");
}
