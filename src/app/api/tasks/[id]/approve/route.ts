import { taskDecisionSchema } from "@/features/agent/schema";
import decideTask from "@/features/agent/server/decide-task";
import handle from "@/lib/api/handle";
import parseBody from "@/lib/api/parse-body";
import requireUser from "@/lib/auth/require-user";

type Context = RouteContext<"/api/tasks/[id]/approve">;

export const POST = handle(async (request, { params }: Context) => {
  const { name } = await requireUser();
  const { id } = await params;
  return decideTask(id, await parseBody(request, taskDecisionSchema), name);
});
