"use client";

import Link from "next/link";
import WhyButton from "@/components/molecules/why-button";
import Button from "@/components/ui/button/button";
import buttonVariants from "@/components/ui/button/button-variants";
import Card from "@/components/ui/card/card";
import CardAction from "@/components/ui/card/card-action";
import CardContent from "@/components/ui/card/card-content";
import CardDescription from "@/components/ui/card/card-description";
import CardHeader from "@/components/ui/card/card-header";
import CardTitle from "@/components/ui/card/card-title";
import formatRupiah from "@/lib/format";
import useApproveTask from "../hooks/use-approve-task";
import type { AgentTask } from "../types";

interface TaskCardProps {
  task: AgentTask;
}

export default function TaskCard({ task }: TaskCardProps) {
  const { id, title, detail, reason, steps, amount, action } = task;
  const { decide, isPending } = useApproveTask(task);
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{detail}</CardDescription>
        <CardAction>
          <WhyButton title={title} reason={reason} steps={steps} />
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col justify-end gap-4">
        {amount !== undefined && (
          <p className="text-3xl font-semibold tabular-nums">
            {formatRupiah(amount)}
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          {action?.kind === "pbjtStatus" ? (
            [action.isPbjt, !action.isPbjt].map((isPbjt) => (
              <Button
                key={String(isPbjt)}
                variant={isPbjt === action.isPbjt ? "default" : "outline"}
                disabled={isPending}
                onClick={() => decide({ kind: "pbjtStatus", isPbjt })}
              >
                {isPbjt ? "Kena PBJT" : "Tidak kena PBJT"}
              </Button>
            ))
          ) : (
            <Button
              disabled={isPending}
              onClick={() => decide({ kind: "approved", amount })}
            >
              Setujui
            </Button>
          )}
          {amount !== undefined && (
            <Link
              href={`/tasks/${id}/edit`}
              className={buttonVariants({ variant: "outline" })}
            >
              Ubah
            </Link>
          )}
          <Button
            variant="ghost"
            disabled={isPending}
            onClick={() => decide({ kind: "rejected" })}
          >
            Tolak
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
