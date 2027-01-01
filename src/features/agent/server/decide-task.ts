import ApiError from "@/lib/api/api-error";
import store from "@/lib/dummy-store";
import formatRupiah from "@/lib/format";
import type { TaskDecision } from "../schema";
import type { Decision } from "../types";
import getTask from "./get-task";

export default async function decideTask(id: string, decision: TaskDecision): Promise<Decision> {
  const task = await getTask(id);
  if (!task) throw new ApiError(404, "Tugas ini sudah diputusin");

  let note = task.amount === undefined ? task.detail : formatRupiah(task.amount);
  if (decision.kind === "changed") {
    if (task.amount === undefined) throw new ApiError(422, "Tugas ini tidak punya nominal");
    note = `Dari ${note} jadi ${formatRupiah(decision.amount)}`;
  }

  const record: Decision = {
    id: crypto.randomUUID(),
    title: task.title,
    kind: decision.kind,
    by: store.business.owner,
    at: new Date().toISOString(),
    note,
  };
  store.tasks = store.tasks.filter((other) => other.id !== id);
  store.decisions.unshift(record);
  return record;
}
