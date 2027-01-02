import store from "@/lib/dummy-store";
import isSameAction from "../domain/is-same-action";
import type { AgentTask, TaskDraft } from "../types";

export default function saveTask(draft: TaskDraft): AgentTask {
  const pending = store.tasks.find(({ action }) =>
    isSameAction(action, draft.action),
  );
  if (pending) return Object.assign(pending, draft);
  const task = { ...draft, id: crypto.randomUUID() };
  store.tasks.unshift(task);
  return task;
}
