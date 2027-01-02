import { chatIdSchema, chatTitleSchema } from "@/features/agent/schema";
import deleteChat from "@/features/agent/server/delete-chat";
import renameChat from "@/features/agent/server/rename-chat";
import ApiError from "@/lib/api/api-error";
import handle from "@/lib/api/handle";
import parseBody from "@/lib/api/parse-body";
import requireUser from "@/lib/auth/require-user";

type Context = RouteContext<"/api/chats/[id]">;

const readId = async ({ params }: Context) => {
  const { data } = chatIdSchema.safeParse((await params).id);
  if (!data) throw new ApiError(404, "Obrolan ini sudah tidak ada");
  return data;
};

export const PUT = handle(async (request, context: Context) => {
  const user = await requireUser();
  const id = await readId(context);
  const { title } = await parseBody(request, chatTitleSchema);
  return renameChat(user.id, id, title);
}, 204);

export const DELETE = handle(async (_request, context: Context) => {
  const user = await requireUser();
  return deleteChat(user.id, await readId(context));
}, 204);
