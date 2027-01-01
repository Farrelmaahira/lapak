import { useState } from "react";
import type { FormValues } from "@/features/wizard/types";
import useSubmit from "@/hooks/use-submit";
import { authClient } from "@/lib/auth-client";
import authRequest from "../auth-request";
import { registerSchema } from "../schema";

export default function useRegister() {
  const [isSent, setIsSent] = useState(false);
  const { run, isPending, message } = useSubmit();

  const register = (values: FormValues) =>
    run(async () => {
      await authRequest(authClient.signUp.email(registerSchema.parse(values)));
      setIsSent(true);
    });

  return { isSent, isPending, message, register };
}
