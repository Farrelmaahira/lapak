import type { AgentTask } from "../types";
import getPendingTasks from "./agent.service";

export default async function getTask(
  id: string,
): Promise<AgentTask | undefined> {
  return (await getPendingTasks()).find((task) => task.id === id);
}
