import { startTransition } from "react";
import useApiAction from "@/hooks/use-api-action";
import useZodForm from "@/hooks/use-zod-form";
import api from "@/lib/api-client";
import { chatTitleSchema } from "../schema";

export default function useRenameChat(id: string, onRenamed: () => void) {
  const { run, isPending } = useApiAction();
  const { errors, onSubmit } = useZodForm(chatTitleSchema, (body) =>
    run(
      async () => {
        await api(`/chats/${id}`, { method: "PUT", body });
        startTransition(onRenamed);
      },
      {
        success: {
          illustration: "plant",
          title: "Nama obrolan diubah",
          description: `Sekarang namanya "${body.title}".`,
        },
        failure: "Nama obrolan gagal diubah",
      },
    ),
  );
  return { errors, isPending, onSubmit };
}
