import { useRouter } from "next/navigation";
import useSubmit from "@/hooks/use-submit";
import useZodForm from "@/hooks/use-zod-form";
import { authClient } from "@/lib/auth-client";
import authRequest from "../auth-request";
import { totpSchema } from "../schema";

export default function useTotpForm(onVerified?: () => void) {
  const router = useRouter();
  const { run, isPending, message } = useSubmit();
  const { errors, onSubmit } = useZodForm(totpSchema, (body) =>
    run(async () => {
      await authRequest(authClient.twoFactor.verifyTotp(body));
      if (onVerified) return onVerified();
      router.push("/onboarding");
      router.refresh();
    }),
  );
  return { isPending, message, errors, onSubmit };
}
