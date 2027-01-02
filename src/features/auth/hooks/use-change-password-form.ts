import useApiAction from "@/hooks/use-api-action";
import useZodForm from "@/hooks/use-zod-form";
import { authClient } from "@/lib/auth-client";
import authRequest from "../auth-request";
import { changePasswordFormSchema } from "../password-schema";

export default function useChangePasswordForm(onChanged: () => void) {
  const { run, isPending } = useApiAction();
  const { errors, onSubmit } = useZodForm(
    changePasswordFormSchema,
    ({ currentPassword, password }) =>
      run(
        async () => {
          await authRequest(
            authClient.changePassword({
              currentPassword,
              newPassword: password,
              revokeOtherSessions: true,
            }),
          );
          onChanged();
        },
        {
          success: {
            illustration: "dancing",
            title: "Password sudah diganti",
            description: "Perangkat lain sudah dikeluarkan dari akunmu.",
          },
          failure: "Password gagal diganti",
        },
      ),
  );
  return { errors, isPending, onSubmit };
}
