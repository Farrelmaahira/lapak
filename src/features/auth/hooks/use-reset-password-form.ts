import { useState } from "react";
import useSubmit from "@/hooks/use-submit";
import useZodForm from "@/hooks/use-zod-form";
import api from "@/lib/api-client";
import { resetPasswordSchema } from "../schema";

export default function useResetPasswordForm() {
  const [isDone, setIsDone] = useState(false);
  const { run, isPending, message } = useSubmit();
  const { errors, onSubmit } = useZodForm(resetPasswordSchema, (body) =>
    run(async () => {
      await api("/reset-password", { method: "POST", body });
      setIsDone(true);
    }),
  );
  return { isDone, isPending, message, errors, onSubmit };
}
