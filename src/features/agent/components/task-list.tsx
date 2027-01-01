import EmptyState from "@/components/molecules/empty-state";
import type { AgentTask } from "../types";
import TaskCard from "./task-card";

interface TaskListProps {
  tasks: AgentTask[];
}

export default function TaskList({ tasks }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <EmptyState
        illustration="chilling"
        title="Beres semua"
        description="Belum ada hal baru yang perlu diputusin."
      />
    );
  }
  return (
    <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
}
