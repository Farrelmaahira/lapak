import { io } from "next/cache";
import getProducts from "@/features/products/server/products.service";
import getSptDraft from "@/features/tax/server/spt.service";
import getTaxMonths from "@/features/tax/server/tax-months.service";
import store from "@/lib/dummy-store";
import type { AgentTask } from "../types";
import buildSptTask from "./build-spt-task";
import buildTaxTask from "./build-tax-task";

export default async function getPendingTasks(): Promise<AgentTask[]> {
  await io();
  const [months, products, draft] = await Promise.all([
    getTaxMonths(),
    getProducts(),
    getSptDraft(),
  ]);
  return store.tasks.flatMap((task) => {
    const { action } = task;
    if (action?.kind === "tax")
      return { ...task, ...buildTaxTask(action, months) };
    if (action?.kind === "spt") return { ...task, ...buildSptTask(draft) };
    const isSettled =
      action?.kind === "pbjtStatus" &&
      !products.some(
        ({ id, isPbjt }) => id === action.productId && isPbjt !== action.isPbjt,
      );
    return isSettled ? [] : task;
  });
}
