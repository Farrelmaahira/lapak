import { useRouter } from "next/navigation";
import type { FormValues } from "@/features/wizard/types";
import useSubmit from "@/hooks/use-submit";
import { authClient } from "@/lib/auth-client";
import authRequest from "../auth-request";
import { registerSchema } from "../schema";

export default function useRegister() {
  const router = useRouter();
  const { run, isPending, message } = useSubmit();

  const register = (values: FormValues) =>
    run(async () => {
      await authRequest(authClient.signUp.email(registerSchema.parse(values)));
      router.push("/onboarding");
      router.refresh();
    });

  return { isPending, message, register };
}
