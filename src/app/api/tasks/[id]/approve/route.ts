import { taskDecisionSchema } from "@/features/agent/schema";
import decideTask from "@/features/agent/server/decide-task";
import handle from "@/lib/api/handle";
import parseBody from "@/lib/api/parse-body";

type Context = RouteContext<"/api/tasks/[id]/approve">;

export const POST = handle(async (request, { params }: Context) =>
  decideTask((await params).id, await parseBody(request, taskDecisionSchema)),
);
