import type {
  AgentTask,
  BendaharaMessage,
  Decision,
  DecisionKind,
  SavedTurn,
} from "../types";
import findDecision from "./find-decision";

export default function restoreChat(
  turns: SavedTurn[],
  pending: AgentTask[],
  history: Decision[],
) {
  const decisions: Record<string, DecisionKind> = {};
  const refresh = (task: AgentTask): AgentTask[] => {
    const current = pending.find(({ id }) => id === task.id);
    if (current) return [current];
    const decision = task.action && findDecision(history, task.action);
    if (!decision) return [];
    decisions[task.id] = decision.kind;
    return [task];
  };

  const messages = turns.flatMap(
    ({ id, question, parts }): BendaharaMessage[] => [
      {
        id: `${id}-tanya`,
        role: "user",
        parts: [{ type: "text", text: question }],
      },
      {
        id,
        role: "assistant",
        parts: parts.flatMap((part) => {
          if (part.type !== "data-proposal") return part;
          const tasks = part.data.tasks.flatMap(refresh);
          if (tasks.length === 0) return [];
          return { ...part, data: { ...part.data, tasks } };
        }),
      },
    ],
  );
  return { messages, decisions };
}
