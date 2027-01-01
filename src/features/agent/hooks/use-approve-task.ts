import pages from "@/config/pages";
import useApiAction from "@/hooks/use-api-action";
import api from "@/lib/api-client";
import decisionLabels from "../decision-labels";
import type { TaskDecision } from "../schema";
import type { AgentTask } from "../types";

export default function useApproveTask({ id, title }: AgentTask) {
  const { run, isPending } = useApiAction();

  const decide = (body: TaskDecision) =>
    run(() => api(`/tasks/${id}/approve`, { method: "POST", body }), {
      success: decisionLabels[body.kind].label,
      description: title,
      redirectTo: pages.home.href,
    });

  return { decide, isPending };
}
