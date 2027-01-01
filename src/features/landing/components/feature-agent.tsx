import type { AgentTask } from "@/features/agent/types";
import features from "../data/features";
import FeatureTitle from "./feature-title";
import TaskCard from "./task-card";

interface FeatureAgentProps {
  tasks: AgentTask[];
}

export default function FeatureAgent({ tasks }: FeatureAgentProps) {
  return (
    <div className="flex flex-col justify-between gap-12 rounded-3xl bg-primary p-3 pt-7 text-primary-foreground lg:rounded-[2.5rem] lg:p-5 lg:pt-12">
      <FeatureTitle
        {...features.agent}
        className="px-4 lg:px-7"
        iconClassName="bg-chart-1 text-black"
      />
      <ul data-deck className="grid content-start gap-3">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </ul>
    </div>
  );
}
