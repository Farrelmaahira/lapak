import Icons from "@/components/icons";
import Button from "@/components/ui/button/button";
import decisionLabels from "../decision-labels";
import useBendahara from "../hooks/use-bendahara";
import type { AgentTask, DecisionKind } from "../types";
import ChatNote from "./chat-note";
import TaskCard from "./task-card";

interface ChatProposalProps {
  tasks: AgentTask[];
  isLast: boolean;
}

export default function ChatProposal({ tasks, isLast }: ChatProposalProps) {
  const { decisions, send, isBusy } = useBendahara();
  const isDone = tasks.every(({ id }) => decisions[id]);
  const summary = (Object.keys(decisionLabels) as DecisionKind[]).flatMap(
    (kind) => {
      const count = tasks.filter(({ id }) => decisions[id] === kind).length;
      return count > 0
        ? `${count} ${decisionLabels[kind].label.toLowerCase()}`
        : [];
    },
  );
  return (
    <>
      {tasks.map((task) => {
        const kind = decisions[task.id];
        if (!kind) return <TaskCard key={task.id} task={task} />;
        return (
          <ChatNote key={task.id} icon={<Icons.check aria-hidden />}>
            {task.title}: {decisionLabels[kind].label.toLowerCase()}
          </ChatNote>
        );
      })}
      {isDone && isLast && (
        <Button
          variant="outline"
          size="sm"
          className="self-start"
          disabled={isBusy}
          onClick={() =>
            send(
              `Usulan tadi sudah aku putuskan: ${summary.join(", ")}. Lanjutkan, ya.`,
            )
          }
        >
          Lanjutkan
        </Button>
      )}
    </>
  );
}
