"use client";

import AmountField from "@/components/molecules/amount-field";
import FormActions from "@/components/molecules/form-actions";
import pages from "@/config/pages";
import useZodForm from "@/hooks/use-zod-form";
import useApproveTask from "../hooks/use-approve-task";
import { taskAmountSchema } from "../schema";
import type { AgentTask } from "../types";

interface TaskAmountFormProps {
  task: AgentTask;
}

export default function TaskAmountForm({ task }: TaskAmountFormProps) {
  const { decide, isPending } = useApproveTask(task);
  const { errors, onSubmit } = useZodForm(taskAmountSchema, ({ amount }) =>
    decide({ kind: "changed", amount }),
  );
  return (
    <form onSubmit={onSubmit} noValidate>
      <AmountField
        name="amount"
        label="Nominal (Rp)"
        defaultValue={task.amount}
        errors={errors.amount}
      />
      <FormActions label="Simpan dan setujui" isPending={isPending} cancelHref={pages.home.href} />
    </form>
  );
}
