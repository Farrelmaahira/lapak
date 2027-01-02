import { useRouter } from "next/navigation";
import { useState } from "react";
import showActionToast from "@/components/molecules/show-action-toast";
import useSubmit from "@/hooks/use-submit";
import useZodForm from "@/hooks/use-zod-form";
import { authClient } from "@/lib/auth-client";
import authRequest from "../auth-request";
import { currentPasswordSchema } from "../password-schema";
import startTwoFactor from "../start-two-factor";
import type { TwoFactorSetup } from "../types";

export default function useTwoFactorSettings(
  isEnabled: boolean,
  onChanged: () => void,
) {
  const router = useRouter();
  const [setup, setSetup] = useState<TwoFactorSetup | null>(null);
  const { run, isPending, message } = useSubmit();
  const { errors, onSubmit } = useZodForm(currentPasswordSchema, (body) =>
    run(async () => {
      if (!isEnabled) {
        setSetup(await startTwoFactor(body.password));
        return;
      }
      await authRequest(authClient.twoFactor.disable(body));
      onChanged();
      showActionToast({
        illustration: "zombieing",
        title: "Verifikasi 2 langkah dimatikan",
        description: "Sekarang masuk cukup pakai password.",
      });
      router.refresh();
    }),
  );
  const finish = () => {
    onChanged();
    showActionToast({
      illustration: "dancing",
      title: "Verifikasi 2 langkah aktif",
      description: "Mulai sekarang, masuk perlu kode dari HP-mu.",
    });
    router.refresh();
  };
  return { setup, finish, isPending, message, errors, onSubmit };
}
