import { io } from "next/cache";
import store from "@/lib/dummy-store";
import type { AgentTask } from "../types";

export default async function getPendingTasks(): Promise<AgentTask[]> {
  await io();
  return store.tasks;
}
