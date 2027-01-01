import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FormCard from "@/components/molecules/form-card";
import PageTemplate from "@/components/templates/page-template";
import TaskAmountForm from "@/features/agent/components/task-amount-form";
import getTask from "@/features/agent/server/get-task";

export const metadata: Metadata = { title: "Ubah nominal" };

export default async function EditTaskPage({ params }: PageProps<"/tasks/[id]/edit">) {
  const task = await getTask((await params).id);
  if (task?.amount === undefined) notFound();
  return (
    <PageTemplate title="Ubah nominal" description={task.title}>
      <FormCard>
        <TaskAmountForm task={task} />
      </FormCard>
    </PageTemplate>
  );
}
