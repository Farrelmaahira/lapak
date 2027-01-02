import Link from "next/link";
import EmptyState from "@/components/molecules/empty-state";
import buttonVariants from "@/components/ui/button/button-variants";
import pages from "@/config/pages";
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
        title="Belum ada yang perlu diputusin"
        description="Minta Bendahara siapin pajakmu, nanti usulannya muncul di sini."
        action={
          <Link href={pages.ask.href} className={buttonVariants()}>
            Tanya Bendahara
          </Link>
        }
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
