import { useState } from "react";
import useSubmit from "@/hooks/use-submit";
import useZodForm from "@/hooks/use-zod-form";
import { authClient } from "@/lib/auth-client";
import authRequest from "../auth-request";
import { newPasswordFormSchema } from "../schema";

export default function useResetPasswordForm(token: string) {
  const [isDone, setIsDone] = useState(false);
  const { run, isPending, message } = useSubmit();
  const { errors, onSubmit } = useZodForm(newPasswordFormSchema, ({ password }) =>
    run(async () => {
      await authRequest(authClient.resetPassword({ newPassword: password, token }));
      setIsDone(true);
    }),
  );
  return { isDone, isPending, message, errors, onSubmit };
}
