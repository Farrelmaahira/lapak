import { useRouter } from "next/navigation";
import { useState } from "react";
import useSubmit from "@/hooks/use-submit";
import useZodForm from "@/hooks/use-zod-form";
import { authClient } from "@/lib/auth-client";
import authRequest from "../auth-request";
import { loginSchema } from "../schema";

export default function useLoginForm() {
  const router = useRouter();
  const [isUnverified, setIsUnverified] = useState(false);
  const { run, isPending, message } = useSubmit();
  const { errors, onSubmit } = useZodForm(loginSchema, (body) =>
    run(async () => {
      if (await authRequest(authClient.signIn.email(body), "EMAIL_NOT_VERIFIED")) {
        setIsUnverified(true);
        return;
      }
      // Yang data usahanya sudah lengkap diteruskan ke dashboard dari sana.
      router.push("/onboarding");
      router.refresh();
    }),
  );
  return { isUnverified, isPending, message, errors, onSubmit };
}
