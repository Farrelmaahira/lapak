import getPendingTasks from "../server/agent.service";
import TaskList from "./task-list";

export default async function TaskSection() {
  return <TaskList tasks={await getPendingTasks()} />;
}
