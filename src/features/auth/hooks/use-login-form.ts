import { useRouter } from "next/navigation";
import { useState } from "react";
import useSubmit from "@/hooks/use-submit";
import useZodForm from "@/hooks/use-zod-form";
import { authClient } from "@/lib/auth-client";
import authRequest from "../auth-request";
import { loginSchema } from "../schema";
import type { TwoFactorSetup } from "../types";

export default function useLoginForm() {
  const router = useRouter();
  const [challengedPassword, setChallengedPassword] = useState("");
  const [setup, setSetup] = useState<TwoFactorSetup | null>(null);
  const { run, isPending, message } = useSubmit();
  const { errors, onSubmit } = useZodForm(loginSchema, (body) =>
    run(async () => {
      const result = await authRequest(authClient.signIn.email(body));
      if ("twoFactorRedirect" in result) {
        setChallengedPassword(body.password);
        return;
      }
      router.push("/onboarding");
      router.refresh();
    }),
  );
  return {
    challengedPassword,
    setup,
    setSetup,
    isPending,
    message,
    errors,
    onSubmit,
  };
}
