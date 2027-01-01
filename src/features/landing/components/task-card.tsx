import StatusBadge from "@/components/atoms/status-badge";
import type { AgentTask } from "@/features/agent/types";
import cn from "@/lib/cn";
import formatRupiah from "@/lib/format";
import taxTones from "../data/tax-tones";

interface TaskCardProps {
  task: AgentTask;
}

export default function TaskCard({ task }: TaskCardProps) {
  const { title, detail, amount } = task;
  const tax = Object.keys(taxTones).find((name) => title.includes(name));
  return (
    <li
      data-deck-card
      className={cn(
        "rounded-2xl p-5 lg:rounded-[1.6rem] lg:p-6",
        tax ? taxTones[tax] : "bg-card text-card-foreground",
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h4 className="text-xl font-semibold tracking-tight">{title}</h4>
          <p>{detail}</p>
        </div>
        <StatusBadge tone="neutral" className={tax && "bg-card"}>
          Perlu kamu periksa
        </StatusBadge>
      </div>
      {amount !== undefined && (
        <p className="mt-6 text-4xl font-semibold tracking-tight tabular-nums lg:text-5xl">
          {formatRupiah(amount)}
        </p>
      )}
    </li>
  );
}
