import useApiAction from "@/hooks/use-api-action";
import api from "@/lib/api-client";
import decisionMessage from "../decision-message";
import type { TaskDecision } from "../schema";
import type { AgentTask, Decision } from "../types";
import useDecisions from "./use-decisions";

export default function useApproveTask(
  { id, title }: AgentTask,
  redirectTo?: string,
) {
  const { run, isPending } = useApiAction();
  const { markDecided } = useDecisions();

  const decide = (body: TaskDecision) =>
    run(
      async () => {
        const { kind } = await api<Decision>(`/tasks/${id}/approve`, {
          method: "POST",
          body,
        });
        markDecided(id, kind);
      },
      {
        success: decisionMessage(body, title),
        failure: "Keputusan gagal disimpan",
        redirectTo,
      },
    );

  return { decide, isPending };
}
