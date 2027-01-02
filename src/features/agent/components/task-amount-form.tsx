"use client";

import AmountField from "@/components/molecules/amount-field";
import FormActions from "@/components/molecules/form-actions";
import TextField from "@/components/molecules/text-field";
import pages from "@/config/pages";
import useZodForm from "@/hooks/use-zod-form";
import useApproveTask from "../hooks/use-approve-task";
import { taskAmountSchema } from "../schema";
import type { AgentTask } from "../types";

interface TaskAmountFormProps {
  task: AgentTask;
}

export default function TaskAmountForm({ task }: TaskAmountFormProps) {
  const { decide, isPending } = useApproveTask(task, pages.home.href);
  const { errors, onSubmit } = useZodForm(taskAmountSchema, (values) =>
    decide({ kind: "changed", ...values }),
  );
  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <AmountField
        name="amount"
        label="Nominal (Rp)"
        defaultValue={task.amount}
        errors={errors.amount}
      />
      <TextField
        name="reason"
        label="Alasan diubah"
        hint="Ikut tercatat di Riwayat."
        maxLength={200}
        errors={errors.reason}
      />
      <FormActions
        label="Simpan dan setujui"
        isPending={isPending}
        cancelHref={pages.home.href}
      />
    </form>
  );
}
