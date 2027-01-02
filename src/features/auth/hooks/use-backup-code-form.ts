import useSubmit from "@/hooks/use-submit";
import useZodForm from "@/hooks/use-zod-form";
import { authClient } from "@/lib/auth-client";
import authRequest from "../auth-request";
import { backupCodeSchema } from "../schema";
import startTwoFactor from "../start-two-factor";
import type { TwoFactorSetup } from "../types";

export default function useBackupCodeForm(
  password: string,
  onSetup: (setup: TwoFactorSetup) => void,
) {
  const { run, isPending, message } = useSubmit();
  const { errors, onSubmit } = useZodForm(backupCodeSchema, (body) =>
    run(async () => {
      await authRequest(authClient.twoFactor.verifyBackupCode(body));
      await authRequest(authClient.twoFactor.disable({ password }));
      onSetup(await startTwoFactor(password));
    }),
  );
  return { isPending, message, errors, onSubmit };
}
