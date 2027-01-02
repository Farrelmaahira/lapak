import getProduct from "@/features/products/server/get-product";
import ApiError from "@/lib/api/api-error";
import store from "@/lib/dummy-store";
import type { TaskDecision } from "../schema";
import type { Decision } from "../types";
import applyDecision from "./apply-decision";
import getTask from "./get-task";

export default async function decideTask(
  id: string,
  decision: TaskDecision,
  by: string,
): Promise<Decision> {
  const task = await getTask(id);
  const product =
    task?.action?.kind === "pbjtStatus"
      ? await getProduct(task.action.productId)
      : undefined;

  if (!task || !store.tasks.some((other) => other.id === id)) {
    throw new ApiError(404, "Tugas ini sudah diputusin");
  }
  const record: Decision = {
    id: crypto.randomUUID(),
    title: task.title,
    by,
    at: new Date().toISOString(),
    action: task.action,
    ...applyDecision(task, decision, product),
  };
  store.tasks = store.tasks.filter((other) => other.id !== id);
  store.decisions.unshift(record);
  return record;
}
