import { useState } from "react";
import useSubmit from "@/hooks/use-submit";
import useZodForm from "@/hooks/use-zod-form";
import { authClient } from "@/lib/auth-client";
import authRequest from "../auth-request";
import { forgotPasswordSchema } from "../schema";

export default function useForgotPasswordForm() {
  const [isSent, setIsSent] = useState(false);
  const { run, isPending, message } = useSubmit();
  const { errors, onSubmit } = useZodForm(forgotPasswordSchema, (body) =>
    run(async () => {
      await authRequest(authClient.requestPasswordReset(body));
      setIsSent(true);
    }),
  );
  return { isSent, isPending, message, errors, onSubmit };
}
